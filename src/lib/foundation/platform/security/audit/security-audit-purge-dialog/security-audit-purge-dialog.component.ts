import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";

/**
 * Confirmación de limpieza manual de intentos. Exige escribir PURGAR para
 * evitar borrados accidentales.
 */
@Component({
  selector: "app-security-audit-purge-dialog",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./security-audit-purge-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityAuditPurgeDialogComponent {
  readonly mode = input.required<"selected" | "all" | "older">();
  readonly count = input(0);
  readonly saving = input(false);
  readonly error = input("");

  readonly confirm = output<number | undefined>();
  readonly close = output<void>();

  readonly confirmation = signal("");
  olderDays = 30;

  canConfirm(): boolean {
    const daysOk = !this.modeIsOlder() || (Number.isInteger(this.olderDays) && this.olderDays >= 1 && this.olderDays <= 3650);
    return this.confirmation().trim().toUpperCase() === "PURGAR" && daysOk;
  }

  modeIsOlder(): boolean {
    return this.mode() === "older";
  }

  submit(form: NgForm, _event?: Event): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (!this.canConfirm()) {
      const daysInvalid =
        this.modeIsOlder() &&
        !(Number.isInteger(this.olderDays) && this.olderDays >= 1 && this.olderDays <= 3650);
      if (daysInvalid) {
        form.control.get("purgeOlderDays")?.setErrors({ pattern: true });
      }
      if (this.confirmation().trim().toUpperCase() !== "PURGAR") {
        form.control.get("purgeConfirmation")?.setErrors({ pattern: true });
      }
      form.control.markAllAsTouched();
      return;
    }
    this.confirm.emit(this.modeIsOlder() ? this.olderDays : undefined);
  }
}
