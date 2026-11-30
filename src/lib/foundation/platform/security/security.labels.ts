import { RegistrationDecision } from "./security.service";

export const DECISION_LABELS: Record<RegistrationDecision, string> = {
  allowed: "Permitido",
  rejected: "Rechazado",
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
