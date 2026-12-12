import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { MessageModule } from "primeng/message";
import { ApiService } from "../../../core/services/api.service";
import { SILENT_AUTH_CONTEXT } from "../../../core/http/http-context.tokens";
import { FOUNDATION_CONFIG } from "../../../config/foundation.config";

/**
 * Solicitud del enlace de recuperación. La misma pantalla atiende a empresas
 * (`/forgot-password`) y a empleados (`/employee/forgot-password`); el modo se
 * deduce de la ruta para no duplicar el formulario.
 */
@Component({
  selector: "app-forgot-password",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ButtonModule, InputTextModule, MessageModule, RouterLink],
  templateUrl: "./forgot-password.component.html",
})
export class ForgotPasswordComponent {
  private readonly api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private readonly route = inject(ActivatedRoute);
  readonly product = inject(FOUNDATION_CONFIG).product;

  readonly employeeMode =
    this.route.snapshot.routeConfig?.path?.startsWith("employee/") ?? false;
  readonly loginPath = this.employeeMode ? "/employee/login" : "/login";

  email = "";
  readonly sent = signal(false);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  submit(): void {
    this.error.set(null);
    if (!this.email.trim()) {
      this.error.set("Escribe el correo de tu cuenta.");
      return;
    }

    this.loading.set(true);
    const endpoint = this.employeeMode
      ? "/foundation/auth/employees/forgot-password"
      : "/foundation/auth/users/forgot-password";

    this.api.post(endpoint, { email: this.email.trim() }, this.silent).subscribe({
      next: () => {
        this.loading.set(false);
        this.sent.set(true);
      },
      error: (err) => {
        this.loading.set(false);
        this.error.set(
          err.error?.message ?? "No pudimos procesar la solicitud. Inténtalo de nuevo.",
        );
      },
    });
  }
}
