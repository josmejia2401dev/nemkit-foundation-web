import { Component, inject, signal } from "@angular/core";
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
  ],
  templateUrl: "./register.component.html",
})
export class RegisterComponent {
  private api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private router = inject(Router);
  private store = inject(AuthStore);
  private roleHome = inject(RoleHomeService);
  readonly product = inject(FOUNDATION_CONFIG).product;

  fullName = "";
  companyName = "";
  email = "";
  password = "";
  error = signal<string | null>(null);
  loading = signal(false);

  onSubmit(): void {
    this.error.set(null);
    this.loading.set(true);
    this.api
      .post<any>("/foundation/auth/users/register", {
        fullName: this.fullName,
        companyName: this.companyName,
        email: this.email,
        password: this.password,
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
          this.error.set(
            error.error?.message ??
              "No pudimos crear tu cuenta. Inténtalo de nuevo.",
          );
        },
      });
  }
}
