import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { FormsModule } from "@angular/forms";

/** Confirmación de bloqueo en lote de los intentos seleccionados. */
@Component({
  selector: "app-security-audit-bulk-dialog",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./security-audit-bulk-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityAuditBulkDialogComponent {
  readonly count = input.required<number>();
  readonly saving = input(false);
  readonly error = input("");

  readonly submitBulk = output<boolean>();
  readonly close = output<void>();

  includeSubnet = false;

  submit(): void {
    this.submitBulk.emit(this.includeSubnet);
  }
}
