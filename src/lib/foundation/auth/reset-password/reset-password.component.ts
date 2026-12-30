import { Location } from "@angular/common";
import { ChangeDetectionStrategy, Component, ViewChild, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { MessageModule } from "primeng/message";
import { ApiService } from "../../../core/services/api.service";
import { SILENT_AUTH_CONTEXT } from "../../../core/http/http-context.tokens";
import { FOUNDATION_CONFIG } from "../../../config/foundation.config";
import {
  PASSWORD_MIN_LENGTH,
  PasswordStrength,
  passwordStrength,
  validatePassword,
} from "../../../core/auth/password-policy";
import { TurnstileWidgetComponent } from "../../../shared/security/turnstile/turnstile-widget.component";
import {
  detectCountryOptional,
  telemetryPayload,
} from "../../../shared/forms/country-select/country-detection";

/**
 * Cambio de contraseña con el token del correo. Acepta el token por
 * `?token=…` (enlace) o escrito a mano (correo sin enlace configurado).
 * El modo empresa/empleado sale de la ruta y define el endpoint.
 */
@Component({
  selector: "app-reset-password",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    MessageModule,
    RouterLink,
    TurnstileWidgetComponent,
  ],
  templateUrl: "./reset-password.component.html",
})
export class ResetPasswordComponent {
  private readonly api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private readonly route = inject(ActivatedRoute);
  private readonly location = inject(Location);
  private readonly config = inject(FOUNDATION_CONFIG);
  readonly product = this.config.product;
  readonly security = this.config.security;

  @ViewChild(TurnstileWidgetComponent) turnstile?: TurnstileWidgetComponent;

  private readonly telemetryPromise = detectCountryOptional();

  readonly employeeMode =
    this.route.snapshot.routeConfig?.path?.startsWith("employee/") ?? false;
  readonly loginPath = this.employeeMode ? "/employee/login" : "/login";
  readonly forgotPath = this.employeeMode
    ? "/employee/forgot-password"
    : "/forgot-password";
  readonly passwordMinLength = PASSWORD_MIN_LENGTH;

  token = this.consumeTokenFromUrl();
  newPassword = "";
  confirmPassword = "";
  turnstileToken = signal("");
  readonly done = signal(false);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  get captchaRequired(): boolean {
    return Boolean(this.security?.turnstileSiteKey);
  }

  strength(): PasswordStrength {
    return passwordStrength(this.newPassword);
  }

  hasLetterAndNumber(): boolean {
    return /[A-Za-zÀ-ÿ]/.test(this.newPassword) && /\d/.test(this.newPassword);
  }

  async submit(form: NgForm, _event?: Event): Promise<void> {
    this.error.set(null);
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    if (!this.token.trim()) {
      form.control.get("token")?.setErrors({ required: true });
      form.control.markAllAsTouched();
      this.error.set("Abre el enlace del correo o pega el código que recibiste.");
      return;
    }
    const policyError = validatePassword(this.newPassword);
    if (policyError) {
      form.control.get("newPassword")?.setErrors({ policy: true });
      form.control.markAllAsTouched();
      this.error.set(policyError);
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      form.control.get("confirmPassword")?.setErrors({ mismatch: true });
      form.control.markAllAsTouched();
      this.error.set("Las contraseñas no coinciden.");
      return;
    }

    this.loading.set(true);
    const turnstileToken = await this.resolveTurnstileToken();
    if (this.captchaRequired && !turnstileToken) {
      this.loading.set(false);
      this.error.set(
        "No pudimos completar la verificación de seguridad. Inténtalo de nuevo.",
      );
      return;
    }

    const endpoint = this.employeeMode
      ? "/foundation/auth/employees/reset-password"
      : "/foundation/auth/users/reset-password";

    const telemetry = telemetryPayload(await this.telemetryPromise.catch(() => null));

    this.api
      .post(
        endpoint,
        {
          token: this.token.trim(),
          newPassword: this.newPassword,
          ...telemetry,
          ...(turnstileToken ? { turnstileToken } : {}),
        },
        this.silent,
      )
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.done.set(true);
        },
        error: (err) => {
          this.loading.set(false);
          this.turnstile?.reset();
          this.turnstileToken.set("");
          const code = err?.error?.code;
          if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
            this.error.set(
              "No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.",
            );
            return;
          }
          if (code === "TOO_MANY_REQUESTS" || err?.status === 429) {
            this.error.set(
              "Demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.",
            );
            return;
          }
          const invalid = err?.status === 400;
          this.error.set(
            invalid
              ? "El enlace venció o no es válido. Solicita uno nuevo."
              : err?.error?.message ?? "No pudimos cambiar la contraseña. Inténtalo de nuevo.",
          );
        },
      });
  }

  /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
  private async resolveTurnstileToken(): Promise<string> {
    if (!this.captchaRequired) return "";
    const current = this.turnstileToken();
    if (current) return current;
    try {
      const token = (await this.turnstile?.execute()) ?? "";
      this.turnstileToken.set(token);
      return token;
    } catch {
      return "";
    }
  }

  /**
   * Extrae `?token=` y lo elimina de la URL (historial/referrer) conservando
   * el resto de query params. El usuario aún puede pegar el código a mano.
   */
  private consumeTokenFromUrl(): string {
    const token = this.route.snapshot.queryParamMap.get("token") ?? "";
    if (!token) return "";
    const current = this.location.path();
    const queryIndex = current.indexOf("?");
    const path = queryIndex >= 0 ? current.slice(0, queryIndex) : current;
    const query = queryIndex >= 0 ? current.slice(queryIndex + 1) : "";
    const params = new URLSearchParams(query);
    params.delete("token");
    const nextQuery = params.toString();
    this.location.replaceState(nextQuery ? `${path}?${nextQuery}` : path);
    return token;
  }
}
