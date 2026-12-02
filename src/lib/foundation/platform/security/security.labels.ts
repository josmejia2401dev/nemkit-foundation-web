import { CountryAction, RegistrationDecision, ReviewStatus } from "./security.service";

export const DECISION_LABELS: Record<RegistrationDecision, string> = {
  allowed: "Permitido",
  rejected: "Rechazado",
  blocked: "Bloqueado",
};

export const REVIEW_LABELS: Record<ReviewStatus, string> = {
  pending: "Sin revisar",
  reviewed: "Revisado",
  dismissed: "Descartado",
};

export const COUNTRY_ACTION_LABELS: Record<CountryAction, string> = {
  allow: "Permitido",
  block: "Bloqueado",
};

export const SIGNAL_LABELS: Record<string, string> = {
  captcha_failed: "Captcha fallido",
  rate_limit: "Límite de intentos",
  blocked: "Indicador bloqueado",
  country_blocked: "País bloqueado",
  empty_user_agent: "Sin navegador",
  disposable_email: "Correo temporal",
};

export const ADMIN_ACTION_LABELS: Record<string, string> = {
  "settings.update": "Configuración actualizada",
  "settings.reset": "Configuración restaurada",
  "country.create": "País agregado",
  "country.update": "País actualizado",
  "country.bulk": "Países modificados en lote",
  "country.delete": "País eliminado",
  "blocked_email.create": "Correo bloqueado",
  "blocked_email.update": "Bloqueo de correo actualizado",
  "blocked_email.delete": "Bloqueo de correo eliminado",
  "blocked_ip.create": "IP bloqueada",
  "blocked_ip.update": "Bloqueo de IP actualizado",
  "blocked_ip.delete": "Bloqueo de IP eliminado",
  "exception.create": "Excepción creada",
  "exception.update": "Excepción actualizada",
  "exception.delete": "Excepción eliminada",
  "attempt.review": "Intento revisado",
  "attempt.block": "Intento bloqueado",
  "attempt.unblock": "Intento desbloqueado",
  "attempt.bulk_block": "Bloqueo desde intentos",
  "attempt.purge": "Intentos purgados",
};

export const REASON_LABELS: Record<string, string> = {
  OK: "Registro permitido",
  IP_BLOCKED: "IP bloqueada",
  EMAIL_BLOCKED: "Correo bloqueado",
  DOMAIN_BLOCKED: "Dominio bloqueado",
  COUNTRY_NOT_ALLOWED: "País no permitido",
  COUNTRY_UNKNOWN: "País desconocido",
  CAPTCHA_REQUIRED: "Captcha requerido",
  CAPTCHA_FAILED: "Captcha inválido",
  RATE_LIMIT_IP: "Límite por IP",
  RATE_LIMIT_EMAIL: "Límite por correo",
  RATE_LIMIT_SUBNET: "Límite por subred",
  REGISTRATION_FAILED: "Fallo al registrar",
};

export const BLOCK_REASONS = [
  { value: "manual", label: "Manual" },
  { value: "abuse", label: "Abuso" },
  { value: "bot", label: "Bot" },
  { value: "fraud", label: "Fraude" },
  { value: "disposable", label: "Correo temporal" },
  { value: "import", label: "Importación" },
];

export function reasonLabel(code: string): string {
  return REASON_LABELS[code] ?? code;
}

export function signalLabel(code: string): string {
  return SIGNAL_LABELS[code] ?? code;
}

export function adminActionLabel(action: string): string {
  return ADMIN_ACTION_LABELS[action] ?? action;
}
