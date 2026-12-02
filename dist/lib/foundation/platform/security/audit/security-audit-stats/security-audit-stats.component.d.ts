import { AttemptStats } from "@foundation/foundation/platform/security/security.service";
import { reasonLabel, signalLabel } from "@foundation/foundation/platform/security/security.labels";
import * as i0 from "@angular/core";
/** Resumen de intentos filtrados de la auditoría. */
export declare class SecurityAuditStatsComponent {
    readonly summary: import("@angular/core").InputSignal<AttemptStats>;
    readonly reasonLabel: typeof reasonLabel;
    readonly signalLabel: typeof signalLabel;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditStatsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditStatsComponent, "app-security-audit-stats", never, { "summary": { "alias": "summary"; "required": true; "isSignal": true; }; }, {}, never, never, true, never>;
}
