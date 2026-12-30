import { ChangeDetectionStrategy, Component, ViewChild, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { MessageModule } from "primeng/message";
import { ApiService } from "../../../core/services/api.service";
import { SILENT_AUTH_CONTEXT } from "../../../core/http/http-context.tokens";
import { FOUNDATION_CONFIG } from "../../../config/foundation.config";
import { TurnstileWidgetComponent } from "../../../shared/security/turnstile/turnstile-widget.component";
import {
  detectCountryOptional,
  telemetryPayload,
} from "../../../shared/forms/country-select/country-detection";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

/**
 * Solicitud del enlace de recuperación. La misma pantalla atiende a empresas
 * (`/forgot-password`) y a empleados (`/employee/forgot-password`); el modo se
 * deduce de la ruta para no duplicar el formulario.
 */
@Component({
  selector: "app-forgot-password",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    FormsModule,
    ButtonModule,
    InputTextModule,
    MessageModule,
    RouterLink,
    TurnstileWidgetComponent,
  ],
  templateUrl: "./forgot-password.component.html",
})
export class ForgotPasswordComponent {
  private readonly api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private readonly route = inject(ActivatedRoute);
  private readonly config = inject(FOUNDATION_CONFIG);
  readonly product = this.config.product;
  readonly security = this.config.security;

  @ViewChild(TurnstileWidgetComponent) turnstile?: TurnstileWidgetComponent;

  private readonly telemetryPromise = detectCountryOptional();

  readonly employeeMode =
    this.route.snapshot.routeConfig?.path?.startsWith("employee/") ?? false;
  readonly loginPath = this.employeeMode ? "/employee/login" : "/login";

  email = "";
  turnstileToken = signal("");
  readonly sent = signal(false);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  get captchaRequired(): boolean {
    return Boolean(this.security?.turnstileSiteKey);
  }

  async submit(form: NgForm, _event?: Event): Promise<void> {
    this.error.set(null);
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    const email = this.email.trim();
    if (!email) {
      form.control.get("email")?.setErrors({ required: true });
      form.control.markAllAsTouched();
      this.error.set("Escribe el correo de tu cuenta.");
      return;
    }
    if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
      form.control.get("email")?.setErrors({ email: true });
      form.control.markAllAsTouched();
      this.error.set("Escribe un correo electrónico válido.");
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
      ? "/foundation/auth/employees/forgot-password"
      : "/foundation/auth/users/forgot-password";

    const telemetry = telemetryPayload(await this.telemetryPromise.catch(() => null));

    this.api
      .post(
        endpoint,
        {
          email,
          ...telemetry,
          ...(turnstileToken ? { turnstileToken } : {}),
        },
        this.silent,
      )
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.sent.set(true);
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
          this.error.set(
            err?.error?.message ?? "No pudimos procesar la solicitud. Inténtalo de nuevo.",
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
}
