import { LimitStatus } from "@foundation/core/services/limits.service";
import * as i0 from "@angular/core";
export declare class PlanLimitBannerComponent {
    label: import("@angular/core").InputSignal<string>;
    plan: import("@angular/core").InputSignal<string>;
    limit: import("@angular/core").InputSignal<LimitStatus | null>;
    readonly atLimit: import("@angular/core").Signal<boolean>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PlanLimitBannerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PlanLimitBannerComponent, "app-plan-limit-banner", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "plan": { "alias": "plan"; "required": true; "isSignal": true; }; "limit": { "alias": "limit"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
