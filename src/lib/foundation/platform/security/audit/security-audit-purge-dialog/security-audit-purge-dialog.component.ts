import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";

export interface SecurityPurgeRequest {
  before: string;
  decision?: string;
}

/** Confirmación de purga definitiva de intentos antiguos. */
@Component({
  selector: "app-security-audit-purge-dialog",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./security-audit-purge-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityAuditPurgeDialogComponent {
  readonly saving = input(false);
  readonly error = input("");

  readonly submitPurge = output<SecurityPurgeRequest>();
  readonly close = output<void>();

  readonly localError = signal("");

  before = "";
  decision = "rejected";
  confirm = "";

  submit(): void {
    if (this.confirm.trim().toUpperCase() !== "PURGAR") {
      this.localError.set("Escribe PURGAR para confirmar.");
      return;
    }
    if (!this.before) {
      this.localError.set("Elige la fecha de corte.");
      return;
    }
    this.localError.set("");
    this.submitPurge.emit({
      before: new Date(`${this.before}T00:00:00.000Z`).toISOString(),
      decision: this.decision || undefined,
    });
  }
}
