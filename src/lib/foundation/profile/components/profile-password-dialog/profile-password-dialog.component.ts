import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  inject,
  input,
  output,
} from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NotificationService } from "../../../../core/services/notification.service";

export interface PasswordChange {
  currentPassword: string;
  newPassword: string;
}

/** Diálogo de cambio de contraseña; valida y delega el envío al perfil. */
@Component({
  selector: "app-profile-password-dialog",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./profile-password-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePasswordDialogComponent implements AfterViewInit {
  private readonly notifications = inject(NotificationService);
  private readonly host = inject<ElementRef<HTMLElement>>(ElementRef);

  readonly saving = input(false);
  readonly submitChange = output<PasswordChange>();
  readonly close = output<void>();

  currentPassword = "";
  newPassword = "";
  confirmPassword = "";

  ngAfterViewInit(): void {
    this.host.nativeElement.querySelector<HTMLInputElement>("input")?.focus();
  }

  @HostListener("document:keydown.escape")
  onEscape(): void {
    if (!this.saving()) this.close.emit();
  }

  submit(): void {
    if (!this.currentPassword || !this.newPassword) {
      this.notifications.warn("Completa los campos", "Todos los campos son obligatorios.");
      return;
    }
    if (this.newPassword.length < 6) {
      this.notifications.warn("Contraseña muy corta", "Usa al menos seis caracteres.");
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      this.notifications.warn(
        "Las contraseñas no coinciden",
        "Confirma la contraseña nueva correctamente.",
      );
      return;
    }
    this.submitChange.emit({
      currentPassword: this.currentPassword,
      newPassword: this.newPassword,
    });
  }

  clear(): void {
    this.currentPassword = "";
    this.newPassword = "";
    this.confirmPassword = "";
  }
}
