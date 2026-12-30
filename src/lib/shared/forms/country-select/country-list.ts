export interface CountryOption {
  code: string;
  name: string;
}

/** Países de Sudamérica (ISO 3166-1 alpha-2) para el selector de registro. */
export const SOUTH_AMERICA_COUNTRIES: readonly CountryOption[] = [
  { code: "AR", name: "Argentina" },
  { code: "BO", name: "Bolivia" },
  { code: "BR", name: "Brasil" },
  { code: "CL", name: "Chile" },
  { code: "CO", name: "Colombia" },
  { code: "EC", name: "Ecuador" },
  { code: "GY", name: "Guyana" },
  { code: "PY", name: "Paraguay" },
  { code: "PE", name: "Perú" },
  { code: "SR", name: "Surinam" },
  { code: "UY", name: "Uruguay" },
  { code: "VE", name: "Venezuela" },
] as const;

export const SOUTH_AMERICA_CODES = new Set(SOUTH_AMERICA_COUNTRIES.map((country) => country.code));
