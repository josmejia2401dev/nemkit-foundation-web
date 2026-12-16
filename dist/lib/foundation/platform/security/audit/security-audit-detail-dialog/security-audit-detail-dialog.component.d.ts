import { SecurityAudit } from "../../security.service";
import { eventLabel, reasonLabel, signalLabel } from "../../security.labels";
import * as i0 from "@angular/core";
/** Detalle de un intento de acceso auditado. */
export declare class SecurityAuditDetailDialogComponent {
    readonly item: import("@angular/core").InputSignal<SecurityAudit>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    readonly block: import("@angular/core").OutputEmitterRef<SecurityAudit>;
    readonly unblock: import("@angular/core").OutputEmitterRef<SecurityAudit>;
    readonly decisionLabels: Record<import("@nemkit/foundation-web").RegistrationDecision, string>;
    readonly reviewLabels: Record<import("@nemkit/foundation-web").ReviewStatus, string>;
    readonly eventLabel: typeof eventLabel;
    readonly reasonLabel: typeof reasonLabel;
    readonly signalLabel: typeof signalLabel;
    previousDecisionLabel(item: SecurityAudit): string;
    captchaLabel(item: SecurityAudit): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditDetailDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditDetailDialogComponent, "app-security-audit-detail-dialog", never, { "item": { "alias": "item"; "required": true; "isSignal": true; }; }, { "close": "close"; "block": "block"; "unblock": "unblock"; }, never, never, true, never>;
}
