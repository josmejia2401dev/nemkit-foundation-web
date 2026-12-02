import { LimitStatus, LimitUsage, LimitsService, PlanCatalogEntry } from "@foundation/core/services/limits.service";
import * as i0 from "@angular/core";
/** Plan actual, uso de límites y catálogo disponible para el titular. */
export declare class ProfilePlanCardComponent {
    readonly limits: LimitsService;
    readonly limitLabels: Record<string, string>;
    limitKeys(usage: LimitUsage): string[];
    limitLabel(key: string): string;
    usagePercent(status: LimitStatus): number;
    catalogSummary(plan: PlanCatalogEntry): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfilePlanCardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfilePlanCardComponent, "app-profile-plan-card", never, {}, {}, never, never, true, never>;
}
