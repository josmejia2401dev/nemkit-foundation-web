import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input, output } from "@angular/core";
import { SecurityAudit } from "../../security.service";
import { DECISION_LABELS, REVIEW_LABELS, eventLabel, reasonLabel, signalLabel } from "../../security.labels";

/** Detalle de un intento de acceso auditado. */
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
  readonly unblock = output<SecurityAudit>();

  readonly decisionLabels = DECISION_LABELS;
  readonly reviewLabels = REVIEW_LABELS;
  readonly eventLabel = eventLabel;
  readonly reasonLabel = reasonLabel;
  readonly signalLabel = signalLabel;

  previousDecisionLabel(item: SecurityAudit): string {
    return item.previousDecision ? this.decisionLabels[item.previousDecision] : "—";
  }

  captchaLabel(item: SecurityAudit): string {
    if (item.captchaSuccess) return "Verificado";
    if (item.captchaRequired) return item.captchaError || "Falló";
    return "No exigido";
  }
}
