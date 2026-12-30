import { ChangeDetectionStrategy, Component, OnInit, ViewChild, inject, signal } from "@angular/core";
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
import { CountrySelectComponent } from "../../../shared/forms/country-select/country-select.component";
import {
  CountrySource,
  detectCountryForRegistration,
  getBrowserLocale,
  getBrowserTimezone,
  readCountryCache,
  saveCountryCache,
} from "../../../shared/forms/country-select/country-detection";
import { LegalService, LegalVersions } from "../../legal/legal.service";
import {
  PASSWORD_MIN_LENGTH,
  PasswordStrength,
  passwordStrength,
  validatePassword,
} from "../../../core/auth/password-policy";

@Component({
  selector: "app-register",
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
    CountrySelectComponent,
  ],
  templateUrl: "./register.component.html",
})
export class RegisterComponent implements OnInit {
  private api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private router = inject(Router);
  private store = inject(AuthStore);
  private roleHome = inject(RoleHomeService);
  private readonly config = inject(FOUNDATION_CONFIG);
  private readonly legal = inject(LegalService);
  readonly product = this.config.product;
  readonly security = this.config.security;

  @ViewChild(TurnstileWidgetComponent) turnstile?: TurnstileWidgetComponent;

  fullName = "";
  companyName = "";
  email = "";
  phone = "";
  password = "";
  country = "";
  countrySource: CountrySource | null = null;
  turnstileToken = signal("");
  error = signal<string | null>(null);
  loading = signal(false);
  readonly countryRequired = signal(false);

  readonly passwordMinLength = PASSWORD_MIN_LENGTH;

  /** Versiones publicadas que el usuario está aceptando. */
  readonly legalVersions = signal<LegalVersions | null>(null);
  acceptedTerms = false;
  marketingConsent = false;

  ngOnInit(): void {
    this.loadLegalVersions();
    const cached = readCountryCache();
    if (cached) {
      this.country = cached.country;
      this.countrySource = cached.countrySource;
    }
  }

  onCountryChange(code: string): void {
    if (!code) return;
    this.country = code;
    this.countrySource = "user-selection";
    saveCountryCache({
      country: code,
      countrySource: "user-selection",
      locale: getBrowserLocale(),
      timezone: getBrowserTimezone(),
    });
  }

  /**
   * Las versiones salen del contenido legal empaquetado con el frontend; no se
   * consulta al backend para mostrarlo. Se envían en el registro para que el
   * backend rechace (409) una aceptación de una versión vieja.
   */
  private loadLegalVersions(): void {
    this.legal.documents().subscribe({
      next: (response) => this.legalVersions.set(response.data.current),
      error: () => this.legalVersions.set(null),
    });
  }

  get captchaRequired(): boolean {
    return Boolean(this.security?.turnstileSiteKey);
  }

  strength(): PasswordStrength {
    return passwordStrength(this.password);
  }

  hasLetterAndNumber(): boolean {
    return /[A-Za-zÀ-ÿ]/.test(this.password) && /\d/.test(this.password);
  }

  async onSubmit(form: NgForm): Promise<void> {
    this.error.set(null);
    if (form.invalid) {
      form.control.markAllAsTouched();
    }
    if (!this.acceptedTerms) {
      form.control.get("acceptedTerms")?.setErrors({ required: true });
      form.control.markAllAsTouched();
      this.error.set(
        "Debes aceptar los Términos y Condiciones y la Política de Tratamiento de Datos Personales para continuar.",
      );
      return;
    }
    // No se consume la verificación si faltan datos: el reto solo corre con un
    // formulario válido y la intención explícita de registrarse.
    if (form.invalid) {
      this.error.set(
        "Revisa los datos: hay campos obligatorios incompletos o con formato inválido.",
      );
      return;
    }
    const policyError = validatePassword(this.password, {
      email: this.email,
      fullName: this.fullName,
    });
    if (policyError) {
      form.control.get("password")?.setErrors({ policy: true });
      form.control.markAllAsTouched();
      this.error.set(policyError);
      return;
    }

    if (!this.country) {
      this.loading.set(true);
      const detection = await detectCountryForRegistration();
      if (!detection.country) {
        this.loading.set(false);
        this.countryRequired.set(true);
        this.error.set(
          "No pudimos detectar tu país automáticamente. Selecciónalo para continuar.",
        );
        return;
      }
      this.country = detection.country;
      this.countrySource = detection.countrySource ?? "client";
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

    const legal = this.legalVersions();
    const locale = getBrowserLocale();
    const timezone = getBrowserTimezone();
    this.api
      .post<any>("/foundation/auth/users/register", {
        fullName: this.fullName,
        companyName: this.companyName,
        email: this.email,
        phone: this.phone,
        password: this.password,
        acceptedTerms: true,
        marketingConsent: this.marketingConsent,
        ...(this.country
          ? { country: this.country, countrySource: this.countrySource ?? "user-selection" }
          : {}),
        ...(locale ? { locale } : {}),
        ...(timezone ? { timezone } : {}),
        ...(legal
          ? { termsVersion: legal.termsVersion, privacyVersion: legal.privacyVersion }
          : {}),
        ...(turnstileToken ? { turnstileToken } : {}),
        ...(this.product.businessType
          ? { businessType: this.product.businessType }
          : {}),
      }, this.silent)
      .subscribe({
        next: (response) => {
          this.loading.set(false);
          if (this.product.supportsEmailVerification === false) {
            this.store.setSession(
              response.data?.user,
              response.data?.accessToken,
              response.data?.company,
              "company",
              response.data?.csrfToken,
            );
            this.router.navigateByUrl(
              this.roleHome.homeForRoles(response.data?.user?.roles),
            );
            return;
          }
          this.router.navigate(["/verify-email"], {
            queryParams: {
              email: this.email,
              sent: response.data?.verificationEmailSent === false ? "0" : "1",
            },
          });
        },
        error: (error) => {
          this.loading.set(false);
          this.turnstile?.reset();
          // 409: los documentos cambiaron; refrescar la versión evita que el
          // usuario reintente con una versión que ya no se acepta.
          if (error.status === 409) this.loadLegalVersions();
          const code = error.error?.code;
          if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
            this.error.set(
              "No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.",
            );
            return;
          }
          if (code === "COUNTRY_NOT_ALLOWED") {
            this.error.set(
              "El registro no está disponible en tu región.",
            );
            return;
          }
          if (code === "COUNTRY_UNKNOWN") {
            this.countryRequired.set(true);
            this.country = "";
            this.countrySource = null;
            this.error.set(
              "No pudimos identificar tu país. Selecciónalo para continuar.",
            );
            return;
          }
          this.error.set(
            error.error?.message ??
              "No pudimos crear tu cuenta. Inténtalo de nuevo.",
          );
        },
      });
  }

  /**
   * Obtiene el token de Turnstile. En modo `execute` el widget no resuelve el
   * reto al montarse: se lanza aquí, cuando el usuario ya envió el formulario.
   * Si el reto falla o se cancela se devuelve vacío y el registro se detiene.
   */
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
