import { LimitStatus, LimitUsage, LimitsService, PlanCatalogEntry } from "../../../../core/services/limits.service";
import { PaymentInstructions } from "../../../../core/services/billing.service";
import * as i0 from "@angular/core";
/** Plan actual, uso de límites, catálogo y datos de pago para el titular. */
export declare class ProfilePlanCardComponent {
    readonly limits: LimitsService;
    private readonly billing;
    private readonly notifications;
    readonly payingPlan: import("@angular/core").WritableSignal<PlanCatalogEntry | null>;
    readonly paymentInstructions: import("@angular/core").WritableSignal<PaymentInstructions | null>;
    readonly paymentLoading: import("@angular/core").WritableSignal<boolean>;
    readonly limitLabels: Record<string, string>;
    readonly featureLabels: Record<string, string>;
    limitKeys(usage: LimitUsage): string[];
    limitLabel(key: string): string;
    usagePercent(status: LimitStatus): number;
    catalogSummary(plan: PlanCatalogEntry): string;
    openPayDialog(plan: PlanCatalogEntry): void;
    closePayDialog(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfilePlanCardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfilePlanCardComponent, "app-profile-plan-card", never, {}, {}, never, never, true, never>;
}
