import { OnInit } from "@angular/core";
import { SecuritySummary } from "@foundation/foundation/platform/security/security.service";
import { reasonLabel } from "@foundation/foundation/platform/security/security.labels";
import * as i0 from "@angular/core";
export declare class SecuritySummaryComponent implements OnInit {
    private service;
    readonly decisionLabels: Record<import("@nemkit/foundation-web").RegistrationDecision, string>;
    summary: import("@angular/core").WritableSignal<SecuritySummary | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    error: import("@angular/core").WritableSignal<string>;
    ngOnInit(): void;
    load(): void;
    reasonLabel: typeof reasonLabel;
    share(count: number): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecuritySummaryComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecuritySummaryComponent, "app-security-summary", never, {}, {}, never, never, true, never>;
}
