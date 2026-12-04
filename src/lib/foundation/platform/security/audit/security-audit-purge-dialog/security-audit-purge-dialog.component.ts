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
  readonly mode = input.required<"selected" | "all">();
  readonly count = input(0);
  readonly saving = input(false);
  readonly error = input("");

  readonly confirm = output<void>();
  readonly close = output<void>();

  readonly confirmation = signal("");

  canConfirm(): boolean {
    return this.confirmation().trim().toUpperCase() === "PURGAR";
  }
}
