export interface TurnstileExecutor {
  execute(): Promise<string>;
}

export const CAPTCHA_ERROR_MESSAGE =
  "No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.";

/** Ejecuta el reto si aún no hay token; un fallo devuelve `""` para detener el envío. */
export async function resolveTurnstileToken(
  widget: TurnstileExecutor | undefined,
  current: string,
): Promise<string> {
  if (current) return current;
  try {
    return (await widget?.execute()) ?? "";
  } catch {
    return "";
  }
}

/** Traduce los códigos de captcha del backend al mensaje visible. */
export function captchaErrorMessage(code: unknown): string | null {
  return code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED"
    ? CAPTCHA_ERROR_MESSAGE
    : null;
}
