import { AuditEventType, RegistrationDecision, ReviewStatus } from "./security.service";

export const AUDIT_EVENT_LABELS: Record<AuditEventType, string> = {
  registration: "Registro",
  login: "Inicio de sesión",
  password_reset: "Recuperación de contraseña",
};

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


export const SIGNAL_LABELS: Record<string, string> = {
  captcha_failed: "Captcha fallido",
  blocked: "Indicador bloqueado",
  empty_user_agent: "Sin navegador",
  disposable_email: "Correo temporal",
};

export const REASON_LABELS: Record<string, string> = {
  OK: "Acceso permitido",
  IP_BLOCKED: "IP bloqueada",
  EMAIL_BLOCKED: "Correo bloqueado",
  DOMAIN_BLOCKED: "Dominio bloqueado",
  COUNTRY_NOT_ALLOWED: "País no permitido",
  COUNTRY_UNKNOWN: "País desconocido",
  CAPTCHA_REQUIRED: "Captcha requerido",
  CAPTCHA_FAILED: "Captcha inválido",
  REGISTRATION_FAILED: "Fallo al registrar",
  LOGIN_FAILED: "Inicio de sesión fallido",
  PASSWORD_RESET_FAILED: "Fallo en recuperación de contraseña",
};

export const BLOCK_REASONS = [
  { value: "manual", label: "Manual" },
  { value: "abuse", label: "Abuso" },
  { value: "bot", label: "Bot" },
  { value: "fraud", label: "Fraude" },
  { value: "disposable", label: "Correo temporal" },
  { value: "import", label: "Importación" },
];

export function eventLabel(eventType: string | null | undefined): string {
  return AUDIT_EVENT_LABELS[eventType as AuditEventType] ?? "Registro";
}

export function reasonLabel(code: string, eventType?: AuditEventType | null): string {
  if (eventType === "login") {
    if (code === "OK") return "Inicio de sesión permitido";
    if (code === "REGISTRATION_FAILED" || code === "LOGIN_FAILED") return "Inicio de sesión fallido";
  }
  if (eventType === "password_reset") {
    if (code === "OK") return "Recuperación permitida";
    if (code === "REGISTRATION_FAILED" || code === "PASSWORD_RESET_FAILED") return "Recuperación fallida";
  }
  if (eventType === "registration" && code === "OK") return "Registro permitido";
  return REASON_LABELS[code] ?? code;
}

export function signalLabel(code: string): string {
  return SIGNAL_LABELS[code] ?? code;
}


