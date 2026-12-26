import { ChangeDetectionStrategy, Component, OnInit, inject, input, output } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { NotificationService } from "../../../../core/services/notification.service";
import { UserProfile } from "../../profile.models";

export interface ProfileIdentityChanges {
  fullName: string;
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

  ngOnInit(): void {
    this.fullName = this.user().fullName;
  }

  submit(form: NgForm, _event?: Event): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    const fullName = this.fullName.trim();
    if (fullName.length < 2) {
      form.control.get("fullName")?.setErrors({ minlength: true });
      form.control.markAllAsTouched();
      this.notifications.warn("Revisa tus datos", "Escribe un nombre completo válido.");
      return;
    }
    this.save.emit({ fullName });
  }
}
