import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { AttemptStats } from "../../security.service";
import { reasonLabel, signalLabel } from "../../security.labels";

/** Resumen de intentos filtrados de la auditoría. */
@Component({
  selector: "app-security-audit-stats",
  standalone: true,
  templateUrl: "./security-audit-stats.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityAuditStatsComponent {
  readonly summary = input.required<AttemptStats>();
  readonly reasonLabel = reasonLabel;
  readonly signalLabel = signalLabel;
}
