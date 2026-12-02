import { SecurityAudit } from "@foundation/foundation/platform/security/security.service";
import { reasonLabel, signalLabel } from "@foundation/foundation/platform/security/security.labels";
import * as i0 from "@angular/core";
/** Detalle de un intento de registro auditado. */
export declare class SecurityAuditDetailDialogComponent {
    readonly item: import("@angular/core").InputSignal<SecurityAudit>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    readonly block: import("@angular/core").OutputEmitterRef<SecurityAudit>;
    readonly decisionLabels: Record<import("@nemkit/foundation-web").RegistrationDecision, string>;
    readonly reviewLabels: Record<import("@nemkit/foundation-web").ReviewStatus, string>;
    readonly reasonLabel: typeof reasonLabel;
    readonly signalLabel: typeof signalLabel;
    captchaLabel(item: SecurityAudit): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditDetailDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditDetailDialogComponent, "app-security-audit-detail-dialog", never, { "item": { "alias": "item"; "required": true; "isSignal": true; }; }, { "close": "close"; "block": "block"; }, never, never, true, never>;
}
