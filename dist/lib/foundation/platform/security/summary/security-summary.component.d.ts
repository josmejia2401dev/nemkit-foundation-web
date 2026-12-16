import { OnInit } from "@angular/core";
import { SecuritySummary } from "../security.service";
import { eventLabel, reasonLabel } from "../security.labels";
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
    eventLabel: typeof eventLabel;
    share(count: number): number;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecuritySummaryComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecuritySummaryComponent, "app-security-summary", never, {}, {}, never, never, true, never>;
}
