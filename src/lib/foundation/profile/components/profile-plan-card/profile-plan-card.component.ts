import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { LimitStatus, LimitUsage, LimitsService, PlanCatalogEntry } from "../../../../core/services/limits.service";
import { BillingService, PaymentInstructions } from "../../../../core/services/billing.service";
import { NotificationService } from "../../../../core/services/notification.service";

/** Plan actual, uso de límites, catálogo y datos de pago para el titular. */
@Component({
  selector: "app-profile-plan-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./profile-plan-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePlanCardComponent {
  readonly limits = inject(LimitsService);
  private readonly billing = inject(BillingService);
  private readonly notifications = inject(NotificationService);

  readonly payingPlan = signal<PlanCatalogEntry | null>(null);
  readonly paymentInstructions = signal<PaymentInstructions | null>(null);
  readonly paymentLoading = signal(false);

  readonly limitLabels: Record<string, string> = {
    employees: "Empleados",
    products: "Productos",
    contacts: "Contactos",
    customers: "Clientes",
    plans: "Planes",
    tables: "Mesas",
    apiKeys: "API keys",
    notifications: "Notificaciones",
  };

  readonly featureLabels: Record<string, string> = {
    productPhotos: "Fotos por producto",
    productsWithImages: "Productos con fotos",
    maxImageBytes: "Peso máximo de imagen",
  };

  limitKeys(usage: LimitUsage): string[] {
    return Object.keys(usage.limits);
  }

  hasAlternativePlans(): boolean {
    const current = this.limits.usage()?.plan.code;
    return this.limits.plans().some((plan) => plan.code !== current);
  }

  limitLabel(key: string): string {
    return this.limitLabels[key] ?? key;
  }

  usagePercent(status: LimitStatus): number {
    return status.max > 0 ? Math.min(100, Math.round((status.used / status.max) * 100)) : 0;
  }

  catalogSummary(plan: PlanCatalogEntry): string {
    const limits = Object.entries(plan.limits)
      .map(([key, config]) => `${this.limitLabel(key)}: ${config.max}${config.period === "month" ? "/mes" : ""}`);
    const features = Object.entries(plan.features ?? {})
      .filter(([key, value]) => this.featureLabels[key] && (typeof value === "number" || typeof value === "boolean"))
      .map(([key, value]) => {
        if (key === "maxImageBytes" && typeof value === "number") {
          return `${this.featureLabels[key]}: ${Math.round(value / (1024 * 1024))} MB`;
        }
        return `${this.featureLabels[key]}: ${typeof value === "boolean" ? (value ? "Sí" : "No") : value}`;
      });
    return [...limits, ...features].join(" · ");
  }

  openPayDialog(plan: PlanCatalogEntry): void {
    this.payingPlan.set(plan);
    this.paymentInstructions.set(null);
    this.paymentLoading.set(true);
    this.billing.instructions().subscribe({
      next: (instructions) => {
        this.paymentInstructions.set(instructions);
        this.paymentLoading.set(false);
      },
      error: () => {
        this.paymentLoading.set(false);
        this.payingPlan.set(null);
        this.notifications.error("No se pudo cargar el pago", "Intenta nuevamente.");
      },
    });
  }

  closePayDialog(): void {
    this.payingPlan.set(null);
    this.paymentInstructions.set(null);
    this.paymentLoading.set(false);
  }
}
