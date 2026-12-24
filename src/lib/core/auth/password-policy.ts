/**
 * Política de contraseñas compartida con el backend (`nemkit`).
 *
 * Reglas: mínimo 10 caracteres, al menos una letra y un número, sin derivarse
 * del correo o del nombre del usuario y fuera de una lista corta de comunes.
 */

export const PASSWORD_MIN_LENGTH = 10;
export const PASSWORD_MAX_LENGTH = 128;

export type PasswordStrengthScore = 0 | 1 | 2 | 3;
export type PasswordStrengthLabel = "Débil" | "Media" | "Fuerte" | "";

export interface PasswordStrength {
  score: PasswordStrengthScore;
  label: PasswordStrengthLabel;
}

export interface PasswordContext {
  email?: string | null;
  fullName?: string | null;
}

const COMMON_PASSWORDS = new Set<string>([
  "1234567890",
  "12345678910",
  "123456789a",
  "abc1234567",
  "password",
  "password1",
  "password123",
  "contrasena",
  "contrasena1",
  "contrasena123",
  "qwertyuiop",
  "qwerty12345",
  "admin12345",
  "administrador",
  "bienvenido",
  "bienvenido1",
  "iloveyou123",
  "teamo1234",
  "nemkit1234",
  "nemkit2024",
  "colombia123",
  "medellin123",
  "bogota1234",
]);

function normalize(value: string): string {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

function compact(value: string): string {
  return normalize(value).replace(/[^a-z0-9]/g, "");
}

function derivesFromIdentity(password: string, context?: PasswordContext): boolean {
  if (!context) return false;
  const lower = normalize(password);
  const compactPassword = compact(password);

  const email = context.email?.trim().toLowerCase() ?? "";
  if (email) {
    const compactEmail = compact(email);
    if (lower.includes(email) || (compactEmail.length >= 3 && compactPassword.includes(compactEmail))) {
      return true;
    }
    const localPart = compact(email.split("@")[0] ?? "");
    if (localPart.length >= 3 && compactPassword.includes(localPart)) {
      return true;
    }
  }

  const fullName = context.fullName?.trim() ?? "";
  if (fullName) {
    const tokens = fullName
      .split(/\s+/)
      .map((token) => compact(token))
      .filter((token) => token.length >= 3);
    if (tokens.some((token) => compactPassword.includes(token))) return true;
    const joined = tokens.join("");
    if (joined.length >= 4 && compactPassword.includes(joined)) return true;
  }

  return false;
}

/** Devuelve el primer problema de la contraseña o `null` si es válida. */
export function validatePassword(
  password: string,
  context?: PasswordContext,
): string | null {
  if (!password) return "La contraseña es obligatoria.";
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `La contraseña debe tener al menos ${PASSWORD_MIN_LENGTH} caracteres.`;
  }
  if (password.length > PASSWORD_MAX_LENGTH) {
    return `La contraseña no puede superar ${PASSWORD_MAX_LENGTH} caracteres.`;
  }
  if (!/[A-Za-zÀ-ÿ]/.test(password)) {
    return "La contraseña debe incluir al menos una letra.";
  }
  if (!/\d/.test(password)) {
    return "La contraseña debe incluir al menos un número.";
  }
  if (derivesFromIdentity(password, context)) {
    return "La contraseña no puede contener tu correo ni tu nombre.";
  }
  if (COMMON_PASSWORDS.has(normalize(password)) || COMMON_PASSWORDS.has(compact(password))) {
    return "Esa contraseña es demasiado común. Elige una más segura.";
  }
  return null;
}

/** Medidor visual simple: longitud y variedad de caracteres. */
export function passwordStrength(password: string): PasswordStrength {
  if (!password) return { score: 0, label: "" };

  const hasLower = /[a-z]/.test(password);
  const hasUpper = /[A-Z]/.test(password);
  const hasDigit = /\d/.test(password);
  const hasSymbol = /[^A-Za-z0-9]/.test(password);
  const variety = [hasLower, hasUpper, hasDigit, hasSymbol].filter(Boolean).length;

  let score: PasswordStrengthScore = 1;
  if (password.length >= PASSWORD_MIN_LENGTH && variety >= 2) score = 2;
  if (
    (password.length >= 14 && variety >= 3) ||
    (password.length >= 12 && variety >= 4)
  ) {
    score = 3;
  }

  const label: PasswordStrengthLabel =
    score === 3 ? "Fuerte" : score === 2 ? "Media" : "Débil";
  return { score, label };
}
