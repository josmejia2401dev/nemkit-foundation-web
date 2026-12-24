import {
  EnvironmentProviders,
  LOCALE_ID,
  inject,
  makeEnvironmentProviders,
  provideAppInitializer,
} from "@angular/core";
import {
  provideHttpClient,
  withInterceptors,
} from "@angular/common/http";
import { definePreset } from "@primeuix/themes";
import { providePrimeNG } from "primeng/config";
import Aura from "@primeuix/themes/aura";
import { authInterceptor } from "../core/interceptors/auth.interceptor";
import { errorInterceptor } from "../core/interceptors/error.interceptor";
import { failoverInterceptor } from "../core/interceptors/failover.interceptor";
import { loadingInterceptor } from "../core/interceptors/loading.interceptor";
import { BackendEndpointService } from "../core/services/backend-endpoint.service";
import { SessionRestoreService } from "../core/services/session-restore.service";
import { primengSpanish } from "../core/ui/primeng-es";

/** Paletas PrimeNG por acento de producto. */
export const NEMKIT_PRIMARY_PALETTES = {
  green: {
    50: "#EAF4EF",
    100: "#D2E8DE",
    200: "#A6D2C0",
    300: "#7BBCA2",
    400: "#4F9E7F",
    500: "#276650",
    600: "#1F5644",
    700: "#184538",
    800: "#12352B",
    900: "#0C261F",
    950: "#061812",
  },
  amber: {
    50: "#FBF1E7",
    100: "#F5DFC9",
    200: "#EBC09A",
    300: "#E0A458",
    400: "#D18C43",
    500: "#B5653A",
    600: "#9C5232",
    700: "#7F412A",
    800: "#643322",
    900: "#4B271B",
    950: "#2D170F",
  },
  blue: {
    50: "#EAF1FE",
    100: "#D3E1FC",
    200: "#AAC6F9",
    300: "#7FA8FF",
    400: "#5B8FF0",
    500: "#2E6FDB",
    600: "#255BB8",
    700: "#1D4793",
    800: "#163574",
    900: "#102657",
    950: "#091838",
  },
} as const;

export type NemkitAccent = keyof typeof NEMKIT_PRIMARY_PALETTES;

/** Preset PrimeNG con la base oscura transversal y el acento del producto. */
export function createNemkitPreset(accent: NemkitAccent = "green") {
  const palette = NEMKIT_PRIMARY_PALETTES[accent] ?? NEMKIT_PRIMARY_PALETTES.green;

  return definePreset(Aura, {
    semantic: {
      primary: palette,
      colorScheme: {
        dark: {
          primary: {
            color: palette[500],
            contrastColor: "#F3F6F4",
            hoverColor: palette[600],
            activeColor: palette[700],
          },
          surface: {
            0: "#F4F7F5",
            50: "#E3E9E5",
            100: "#BCC7C1",
            200: "#93A39A",
            300: "#6E8077",
            400: "#4B5E54",
            500: "#35463D",
            600: "#25332C",
            700: "#1A241F",
            800: "#121A15",
            900: "#0E1411",
            950: "#0A0F0C",
          },
        },
      },
    },
  });
}

/** HttpClient con loading, auth, errores y failover del foundation. */
export function provideFoundationHttp(): EnvironmentProviders {
  return makeEnvironmentProviders([
    provideHttpClient(
      withInterceptors([
        loadingInterceptor,
        authInterceptor,
        errorInterceptor,
        failoverInterceptor,
      ]),
    ),
    provideAppInitializer(() => inject(BackendEndpointService).initialize()),
    // Después de resolver el nodo activo se restaura la sesión con la cookie
    // HttpOnly. El refresh es una ruta pública del interceptor, sin deadlock.
    provideAppInitializer(() => inject(SessionRestoreService).restore()),
  ]);
}

/** PrimeNG con el tema oscuro Nemkit y el acento del producto. */
export function provideNemkitPrimeNG(accent: NemkitAccent = "green") {
  return providePrimeNG({
    theme: {
      preset: createNemkitPreset(accent),
      options: { darkModeSelector: ".nk-dark", cssLayer: false },
    },
    translation: primengSpanish,
  });
}

/** Locale es-CO para los pipes de Angular. */
export function provideFoundationLocale() {
  return { provide: LOCALE_ID, useValue: "es-CO" };
}
