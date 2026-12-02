import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject } from "@angular/core";
import { LimitStatus, LimitUsage, LimitsService, PlanCatalogEntry } from "../../../../core/services/limits.service";

/** Plan actual, uso de límites y catálogo disponible para el titular. */
@Component({
  selector: "app-profile-plan-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./profile-plan-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePlanCardComponent {
  readonly limits = inject(LimitsService);

  readonly limitLabels: Record<string, string> = {
    employees: "Empleados",
    products: "Productos",
    contacts: "Contactos",
    tables: "Mesas",
    apiKeys: "API keys",
    notifications: "Notificaciones",
  };

  limitKeys(usage: LimitUsage): string[] {
    return Object.keys(usage.limits);
  }

  limitLabel(key: string): string {
    return this.limitLabels[key] ?? key;
  }

  usagePercent(status: LimitStatus): number {
    return status.max > 0 ? Math.min(100, Math.round((status.used / status.max) * 100)) : 0;
  }

  catalogSummary(plan: PlanCatalogEntry): string {
    return Object.entries(plan.limits)
      .map(([key, config]) => `${this.limitLabel(key)}: ${config.max}${config.period === "month" ? "/mes" : ""}`)
      .join(" · ");
  }
}
