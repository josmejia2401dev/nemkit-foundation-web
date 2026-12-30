import { COUNTRY_POLYGONS } from "./country-polygons";
import { SOUTH_AMERICA_CODES } from "./country-list";

export type CountrySource =
  | "browser-geolocation"
  | "browser-locale"
  | "browser-timezone"
  | "user-selection"
  | "client";

export interface CountryDetection {
  country: string | null;
  countrySource: CountrySource | null;
  locale: string | null;
  timezone: string | null;
}

export interface CountryCacheEntry {
  country: string;
  countrySource: CountrySource;
  locale: string | null;
  timezone: string | null;
  savedAt: number;
}

const CACHE_KEY = "nemkit_country_detection_v1";
const CACHE_TTL_MS = 30 * 24 * 60 * 60 * 1000;
const GEOLOCATION_TIMEOUT_MS = 8000;
const OPTIONAL_GEOLOCATION_TIMEOUT_MS = 3000;

const TIMEZONE_COUNTRY: Record<string, string> = {
  "America/Bogota": "CO",
  "America/Caracas": "VE",
  "America/La_Paz": "BO",
  "America/Lima": "PE",
  "America/Santiago": "CL",
  "Pacific/Easter": "CL",
  "America/Guayaquil": "EC",
  "Pacific/Galapagos": "EC",
  "America/Guyana": "GY",
  "America/Asuncion": "PY",
  "America/Paramaribo": "SR",
  "America/Montevideo": "UY",
  "America/Sao_Paulo": "BR",
  "America/Bahia": "BR",
  "America/Belem": "BR",
  "America/Fortaleza": "BR",
  "America/Manaus": "BR",
  "America/Recife": "BR",
  "America/Rio_Branco": "BR",
  "America/Cuiaba": "BR",
  "America/Campo_Grande": "BR",
  "America/Maceio": "BR",
  "America/Porto_Velho": "BR",
  "America/Boa_Vista": "BR",
  "America/Araguaina": "BR",
  "America/Santarem": "BR",
  "America/Noronha": "BR",
  "America/Argentina/Buenos_Aires": "AR",
  "America/Argentina/Cordoba": "AR",
  "America/Argentina/Mendoza": "AR",
  "America/Argentina/Salta": "AR",
  "America/Argentina/Tucuman": "AR",
  "America/Argentina/Catamarca": "AR",
  "America/Argentina/Jujuy": "AR",
  "America/Argentina/La_Rioja": "AR",
  "America/Argentina/Rio_Gallegos": "AR",
  "America/Argentina/San_Juan": "AR",
  "America/Argentina/San_Luis": "AR",
  "America/Argentina/Ushuaia": "AR",
  "America/Buenos_Aires": "AR",
};

function hasWindow(): boolean {
  return typeof window !== "undefined" && typeof navigator !== "undefined";
}

/** Locale principal del navegador (ej. `es-CO`), o null en SSR. */
export function getBrowserLocale(): string | null {
  if (!hasWindow()) return null;
  const languages = Array.isArray(navigator.languages) ? navigator.languages : [];
  const locale = languages[0] ?? navigator.language ?? null;
  return typeof locale === "string" && locale.trim() ? locale.trim() : null;
}

/** Zona horaria IANA del navegador (ej. `America/Bogota`). */
export function getBrowserTimezone(): string | null {
  if (!hasWindow()) return null;
  try {
    const zone = Intl.DateTimeFormat().resolvedOptions().timeZone;
    return typeof zone === "string" && zone.trim() ? zone.trim() : null;
  } catch {
    return null;
  }
}

function regionFromLocale(locale: string | null): string | null {
  if (!locale) return null;
  try {
    const region = new Intl.Locale(locale).maximize().region;
    if (region && SOUTH_AMERICA_CODES.has(region.toUpperCase())) return region.toUpperCase();
  } catch {
    // Fallback manual para navegadores sin Intl.Locale.
  }
  const parts = locale.split(/[-_]/);
  const last = parts[parts.length - 1]?.toUpperCase() ?? "";
  return last.length === 2 && SOUTH_AMERICA_CODES.has(last) ? last : null;
}

/** País de Sudamérica sugerido por el locale del navegador. */
export function detectCountryFromLocale(locale: string | null = getBrowserLocale()): string | null {
  if (!locale) return null;
  return regionFromLocale(locale);
}

/** País de Sudamérica sugerido por la zona horaria IANA. */
export function detectCountryFromTimezone(timezone: string | null = getBrowserTimezone()): string | null {
  if (!timezone) return null;
  if (TIMEZONE_COUNTRY[timezone]) return TIMEZONE_COUNTRY[timezone];
  if (timezone.startsWith("America/Argentina/")) return "AR";
  if (timezone.startsWith("America/Sao_Paulo") || timezone.startsWith("America/Bahia")) return "BR";
  return null;
}

function pointInRing(lng: number, lat: number, ring: number[][]): boolean {
  let inside = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i, i += 1) {
    const xi = ring[i][0];
    const yi = ring[i][1];
    const xj = ring[j][0];
    const yj = ring[j][1];
    const intersect = (yi > lat) !== (yj > lat)
      && lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi;
    if (intersect) inside = !inside;
  }
  return inside;
}

/** Resuelve país ISO-2 desde coordenadas usando polígonos Natural Earth locales. */
export function countryFromCoordinates(latitude: number, longitude: number): string | null {
  if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return null;
  for (const [code, polygons] of Object.entries(COUNTRY_POLYGONS)) {
    for (const polygon of polygons) {
      const [outer, ...holes] = polygon;
      if (!outer || !pointInRing(longitude, latitude, outer)) continue;
      if (holes.some((hole) => pointInRing(longitude, latitude, hole))) continue;
      return code;
    }
  }
  return null;
}

function getCurrentPosition(timeoutMs: number): Promise<GeolocationPosition | null> {
  if (!hasWindow() || !navigator.geolocation) return Promise.resolve(null);
  return new Promise((resolve) => {
    let settled = false;
    const finish = (value: GeolocationPosition | null): void => {
      if (settled) return;
      settled = true;
      clearTimeout(timer);
      resolve(value);
    };
    const timer = setTimeout(() => finish(null), timeoutMs + 250);
    try {
      navigator.geolocation.getCurrentPosition(
        (position) => finish(position),
        () => finish(null),
        { enableHighAccuracy: false, timeout: timeoutMs, maximumAge: 5 * 60 * 1000 },
      );
    } catch {
      finish(null);
    }
  });
}

async function geolocationAlreadyGranted(): Promise<boolean> {
  if (!hasWindow() || !navigator.geolocation || !navigator.permissions?.query) return false;
  try {
    const status = await navigator.permissions.query({ name: "geolocation" as PermissionName });
    return status.state === "granted";
  } catch {
    return false;
  }
}

export function readCountryCache(): CountryCacheEntry | null {
  if (!hasWindow()) return null;
  try {
    const raw = window.localStorage.getItem(CACHE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CountryCacheEntry>;
    if (!parsed || typeof parsed.country !== "string" || !SOUTH_AMERICA_CODES.has(parsed.country)) return null;
    if (!parsed.savedAt || Date.now() - parsed.savedAt > CACHE_TTL_MS) {
      window.localStorage.removeItem(CACHE_KEY);
      return null;
    }
    return {
      country: parsed.country,
      countrySource: (parsed.countrySource as CountrySource) ?? "client",
      locale: typeof parsed.locale === "string" ? parsed.locale : null,
      timezone: typeof parsed.timezone === "string" ? parsed.timezone : null,
      savedAt: parsed.savedAt,
    };
  } catch {
    return null;
  }
}

export function saveCountryCache(detection: CountryDetection): void {
  if (!hasWindow() || !detection.country) return;
  try {
    const entry: CountryCacheEntry = {
      country: detection.country,
      countrySource: detection.countrySource ?? "client",
      locale: detection.locale,
      timezone: detection.timezone,
      savedAt: Date.now(),
    };
    window.localStorage.setItem(CACHE_KEY, JSON.stringify(entry));
  } catch {
    // Sin almacenamiento disponible: la detección sigue funcionando por sesión.
  }
}

export function clearCountryCache(): void {
  if (!hasWindow()) return;
  try {
    window.localStorage.removeItem(CACHE_KEY);
  } catch {
    // noop
  }
}

function withCache(detection: CountryDetection): CountryDetection {
  saveCountryCache(detection);
  return detection;
}

/**
 * Detección para registro: geolocalización (si el usuario acepta) → locale →
 * timezone. Si no logra país devuelve `country: null` para mostrar el selector.
 */
export async function detectCountryForRegistration(
  timeoutMs: number = GEOLOCATION_TIMEOUT_MS,
): Promise<CountryDetection> {
  const locale = getBrowserLocale();
  const timezone = getBrowserTimezone();
  const cached = readCountryCache();
  if (cached) {
    return {
      country: cached.country,
      countrySource: cached.countrySource,
      locale: locale ?? cached.locale,
      timezone: timezone ?? cached.timezone,
    };
  }

  const position = await getCurrentPosition(timeoutMs);
  if (position) {
    const country = countryFromCoordinates(position.coords.latitude, position.coords.longitude);
    if (country) {
      return withCache({
        country,
        countrySource: "browser-geolocation",
        locale,
        timezone,
      });
    }
  }

  const byLocale = detectCountryFromLocale(locale);
  if (byLocale) {
    return withCache({
      country: byLocale,
      countrySource: "browser-locale",
      locale,
      timezone,
    });
  }

  const byTimezone = detectCountryFromTimezone(timezone);
  if (byTimezone) {
    return withCache({
      country: byTimezone,
      countrySource: "browser-timezone",
      locale,
      timezone,
    });
  }

  return { country: null, countrySource: null, locale, timezone };
}

/**
 * Captura opcional para login/recuperación: cache → locale → timezone →
 * geolocalización solo si el permiso ya estaba concedido (nunca muestra prompt).
 */
export async function detectCountryOptional(
  timeoutMs: number = OPTIONAL_GEOLOCATION_TIMEOUT_MS,
): Promise<CountryDetection> {
  const locale = getBrowserLocale();
  const timezone = getBrowserTimezone();
  const cached = readCountryCache();
  if (cached) {
    return {
      country: cached.country,
      countrySource: cached.countrySource,
      locale: locale ?? cached.locale,
      timezone: timezone ?? cached.timezone,
    };
  }

  const byLocale = detectCountryFromLocale(locale);
  if (byLocale) {
    return withCache({
      country: byLocale,
      countrySource: "browser-locale",
      locale,
      timezone,
    });
  }

  const byTimezone = detectCountryFromTimezone(timezone);
  if (byTimezone) {
    return withCache({
      country: byTimezone,
      countrySource: "browser-timezone",
      locale,
      timezone,
    });
  }

  if (await geolocationAlreadyGranted()) {
    const position = await getCurrentPosition(timeoutMs);
    if (position) {
      const country = countryFromCoordinates(position.coords.latitude, position.coords.longitude);
      if (country) {
        return withCache({
          country,
          countrySource: "browser-geolocation",
          locale,
          timezone,
        });
      }
    }
  }

  return { country: null, countrySource: null, locale, timezone };
}

/** Campos opcionales para incluir en el body de peticiones de autenticación. */
export function telemetryPayload(detection: CountryDetection | null): Record<string, string> {
  if (!detection) return {};
  const payload: Record<string, string> = {};
  if (detection.country) {
    payload.country = detection.country;
    if (detection.countrySource) payload.countrySource = detection.countrySource;
  }
  if (detection.locale) payload.locale = detection.locale;
  if (detection.timezone) payload.timezone = detection.timezone;
  return payload;
}
