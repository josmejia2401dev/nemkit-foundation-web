import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { SecurityAudit } from "@foundation/foundation/platform/security/security.service";
import { DECISION_LABELS, REVIEW_LABELS, reasonLabel, signalLabel } from "@foundation/foundation/platform/security/security.labels";

/** Detalle de un intento de registro auditado. */
@Component({
  selector: "app-security-audit-detail-dialog",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./security-audit-detail-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityAuditDetailDialogComponent {
  readonly item = input.required<SecurityAudit>();
  readonly close = output<void>();
  readonly block = output<SecurityAudit>();

  readonly decisionLabels = DECISION_LABELS;
  readonly reviewLabels = REVIEW_LABELS;
  readonly reasonLabel = reasonLabel;
  readonly signalLabel = signalLabel;

  captchaLabel(item: SecurityAudit): string {
    if (item.captchaSuccess) return "Verificado";
    if (item.captchaRequired) return item.captchaError || "Falló";
    return "No exigido";
  }
}
