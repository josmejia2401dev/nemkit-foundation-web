import { ChangeDetectionStrategy, Component, ViewChild, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { Router, RouterLink } from "@angular/router";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { MessageModule } from "primeng/message";
import { ApiService } from "../../../core/services/api.service";
import { AuthStore } from "../../../core/store/auth.store";
import { RoleHomeService } from "../../../core/guards/role-home";
import { FOUNDATION_CONFIG } from "../../../config/foundation.config";
import { SILENT_AUTH_CONTEXT } from "../../../core/http/http-context.tokens";
import { TurnstileWidgetComponent } from "../../../shared/security/turnstile/turnstile-widget.component";
import {
  detectCountryOptional,
  telemetryPayload,
} from "../../../shared/forms/country-select/country-detection";

@Component({
  selector: "app-login",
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
  templateUrl: "./login.component.html",
})
export class LoginComponent {
  private api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private store = inject(AuthStore);
  private router = inject(Router);
  private roleHome = inject(RoleHomeService);
  private readonly config = inject(FOUNDATION_CONFIG);
  readonly product = this.config.product;
  readonly security = this.config.security;

  @ViewChild(TurnstileWidgetComponent) turnstile?: TurnstileWidgetComponent;

  private readonly telemetryPromise = detectCountryOptional();

  email = "";
  password = "";
  turnstileToken = signal("");
  error = signal<string | null>(null);
  loading = signal(false);

  get captchaRequired(): boolean {
    return Boolean(this.security?.turnstileSiteKey);
  }

  async onSubmit(form: NgForm, _event?: Event): Promise<void> {
    this.error.set(null);
    if (form.invalid) {
      form.control.markAllAsTouched();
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

    const telemetry = telemetryPayload(await this.telemetryPromise.catch(() => null));

    this.api
      .post<any>(
        "/foundation/auth/users/login",
        {
          email: this.email,
          password: this.password,
          ...telemetry,
          ...(turnstileToken ? { turnstileToken } : {}),
        },
        this.silent,
      )
      .subscribe({
        next: (res) => {
          this.loading.set(false);
          this.store.setSession(
            res.data.user,
            res.data.accessToken,
            res.data.company,
            "company",
            res.data?.csrfToken,
          );
          this.router.navigateByUrl(this.roleHome.homeForRoles(res.data.user?.roles));
        },
        error: (err) => {
          this.loading.set(false);
          this.turnstile?.reset();
          this.turnstileToken.set("");
          if (err?.error?.code === "EMAIL_NOT_VERIFIED") {
            this.router.navigate(["/verify-email"], {
              queryParams: { email: this.email },
            });
            return;
          }
          const code = err?.error?.code;
          if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
            this.error.set(
              "No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.",
            );
            return;
          }
          this.error.set(
            err.error?.message ??
              "No pudimos iniciar sesión. Revisa tus datos.",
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
