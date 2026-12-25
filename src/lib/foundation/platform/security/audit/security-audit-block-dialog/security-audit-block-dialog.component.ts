import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { SecurityAudit } from "../../security.service";
import { BLOCK_REASONS } from "../../security.labels";

export type SecurityBlockScope = "email" | "domain" | "ip" | "subnet";

export interface SecurityBlockRequest {
  value: string;
  kind: "email" | "domain" | "ip" | "cidr";
  reason: string;
  notes?: string;
}

/** Formulario para bloquear el correo, dominio, IP o subred de un intento. */
@Component({
  selector: "app-security-audit-block-dialog",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./security-audit-block-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityAuditBlockDialogComponent {
  readonly target = input.required<SecurityAudit>();
  readonly reasons = BLOCK_REASONS;
  readonly saving = input(false);
  readonly error = input("");

  readonly submitBlock = output<SecurityBlockRequest>();
  readonly close = output<void>();

  scope: SecurityBlockScope = "email";
  reason = "manual";
  notes = "";

  value(): string {
    const item = this.target();
    if (this.scope === "email") return item.email;
    if (this.scope === "ip") return item.ip ?? "";
    if (this.scope === "subnet") return item.subnet ?? "";
    return item.emailDomain || item.email.split("@")[1] || "";
  }

  submit(form: NgForm, _event?: Event): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    const value = this.value();
    if (!value) return;
    this.submitBlock.emit({
      value,
      kind: this.scope === "subnet" ? "cidr" : this.scope,
      reason: this.reason,
      notes: this.notes.trim() || undefined,
    });
  }
}
