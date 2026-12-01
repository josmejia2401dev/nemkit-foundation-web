import { Component, OnInit, ViewChild, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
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
import { LegalService, LegalVersions } from "../../legal/legal.service";

@Component({
  selector: "app-register",
  standalone: true,
  imports: [
    FormsModule,
    ButtonModule,
    InputTextModule,
    PasswordModule,
    MessageModule,
    RouterLink,
    TurnstileWidgetComponent,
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
  password = "";
  turnstileToken = signal("");
  error = signal<string | null>(null);
  loading = signal(false);

  /** Versiones publicadas que el usuario está aceptando. */
  readonly legalVersions = signal<LegalVersions | null>(null);
  acceptedTerms = false;
  marketingConsent = false;

  ngOnInit(): void {
    this.loadLegalVersions();
  }

  /**
   * Si la consulta falla no se bloquea el registro: el backend registra la
   * versión vigente y el usuario igualmente vio los enlaces a los documentos.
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

  onSubmit(): void {
    this.error.set(null);
    if (!this.acceptedTerms) {
      this.error.set(
        "Debes aceptar los Términos y Condiciones y la Política de Tratamiento de Datos Personales para continuar.",
      );
      return;
    }
    if (this.captchaRequired && !this.turnstileToken()) {
      this.error.set("Completa la verificación de seguridad para continuar.");
      return;
    }
    this.loading.set(true);
    const legal = this.legalVersions();
    this.api
      .post<any>("/foundation/auth/users/register", {
        fullName: this.fullName,
        companyName: this.companyName,
        email: this.email,
        password: this.password,
        acceptedTerms: true,
        marketingConsent: this.marketingConsent,
        ...(legal
          ? { termsVersion: legal.termsVersion, privacyVersion: legal.privacyVersion }
          : {}),
        ...(this.captchaRequired ? { turnstileToken: this.turnstileToken() } : {}),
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
              response.data?.refreshToken,
              response.data?.company,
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
          this.error.set(
            error.error?.message ??
              "No pudimos crear tu cuenta. Inténtalo de nuevo.",
          );
        },
      });
  }
}
