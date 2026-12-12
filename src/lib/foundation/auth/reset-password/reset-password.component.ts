import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { ButtonModule } from "primeng/button";
import { InputTextModule } from "primeng/inputtext";
import { PasswordModule } from "primeng/password";
import { MessageModule } from "primeng/message";
import { ApiService } from "../../../core/services/api.service";
import { SILENT_AUTH_CONTEXT } from "../../../core/http/http-context.tokens";
import { FOUNDATION_CONFIG } from "../../../config/foundation.config";

/**
 * Cambio de contraseña con el token del correo. Acepta el token por
 * `?token=…` (enlace) o escrito a mano (correo sin enlace configurado).
 * El modo empresa/empleado sale de la ruta y define el endpoint.
 */
@Component({
  selector: "app-reset-password",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, ButtonModule, InputTextModule, PasswordModule, MessageModule, RouterLink],
  templateUrl: "./reset-password.component.html",
})
export class ResetPasswordComponent {
  private readonly api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private readonly route = inject(ActivatedRoute);
  readonly product = inject(FOUNDATION_CONFIG).product;

  readonly employeeMode =
    this.route.snapshot.routeConfig?.path?.startsWith("employee/") ?? false;
  readonly loginPath = this.employeeMode ? "/employee/login" : "/login";
  readonly forgotPath = this.employeeMode
    ? "/employee/forgot-password"
    : "/forgot-password";

  token = this.route.snapshot.queryParamMap.get("token") ?? "";
  newPassword = "";
  confirmPassword = "";
  readonly done = signal(false);
  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  submit(): void {
    this.error.set(null);

    if (!this.token.trim()) {
      this.error.set("Abre el enlace del correo o pega el código que recibiste.");
      return;
    }
    if (this.newPassword.length < 6) {
      this.error.set("La contraseña debe tener al menos 6 caracteres.");
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.error.set("Las contraseñas no coinciden.");
      return;
    }

    this.loading.set(true);
    const endpoint = this.employeeMode
      ? "/foundation/auth/employees/reset-password"
      : "/foundation/auth/users/reset-password";

    this.api
      .post(endpoint, { token: this.token.trim(), newPassword: this.newPassword }, this.silent)
      .subscribe({
        next: () => {
          this.loading.set(false);
          this.done.set(true);
        },
        error: (err) => {
          this.loading.set(false);
          const invalid = err.status === 400;
          this.error.set(
            invalid
              ? "El enlace venció o no es válido. Solicita uno nuevo."
              : err.error?.message ?? "No pudimos cambiar la contraseña. Inténtalo de nuevo.",
          );
        },
      });
  }
}
