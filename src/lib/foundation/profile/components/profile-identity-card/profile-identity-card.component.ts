import { ChangeDetectionStrategy, Component, OnInit, inject, input, output } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NotificationService } from "@foundation/core/services/notification.service";
import { UserProfile } from "../../profile.models";

export interface ProfileIdentityChanges {
  fullName: string;
  email: string;
}

/** Tarjeta de identidad y edición de los datos personales del perfil. */
@Component({
  selector: "app-profile-identity-card",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./profile-identity-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileIdentityCardComponent implements OnInit {
  private readonly notifications = inject(NotificationService);

  readonly user = input.required<UserProfile>();
  readonly saving = input(false);
  readonly save = output<ProfileIdentityChanges>();

  fullName = "";
  email = "";

  ngOnInit(): void {
    this.fullName = this.user().fullName;
    this.email = this.user().email;
  }

  submit(): void {
    const fullName = this.fullName.trim();
    const email = this.email.trim().toLowerCase();
    if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      this.notifications.warn("Revisa tus datos", "Escribe tu nombre y un correo electrónico válido.");
      return;
    }
    this.save.emit({ fullName, email });
  }
}
