import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { UserProfileSecurity } from "../../profile.models";

/** Estado de seguridad de la cuenta y acceso al cambio de contraseña. */
@Component({
  selector: "app-profile-security-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./profile-security-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileSecurityCardComponent {
  readonly security = input.required<UserProfileSecurity>();
  readonly changePassword = output<void>();
}
