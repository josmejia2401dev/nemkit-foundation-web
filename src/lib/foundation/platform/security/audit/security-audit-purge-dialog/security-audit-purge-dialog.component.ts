import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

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

  submit(): void {
    if (!this.canConfirm()) return;
    this.confirm.emit(this.modeIsOlder() ? this.olderDays : undefined);
  }
}
