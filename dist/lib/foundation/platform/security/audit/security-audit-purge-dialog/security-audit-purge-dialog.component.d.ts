import * as i0 from "@angular/core";
export interface SecurityPurgeRequest {
    before: string;
    decision?: string;
}
/** Confirmación de purga definitiva de intentos antiguos. */
export declare class SecurityAuditPurgeDialogComponent {
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly error: import("@angular/core").InputSignal<string>;
    readonly submitPurge: import("@angular/core").OutputEmitterRef<SecurityPurgeRequest>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    readonly localError: import("@angular/core").WritableSignal<string>;
    before: string;
    decision: string;
    confirm: string;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditPurgeDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditPurgeDialogComponent, "app-security-audit-purge-dialog", never, { "saving": { "alias": "saving"; "required": false; "isSignal": true; }; "error": { "alias": "error"; "required": false; "isSignal": true; }; }, { "submitPurge": "submitPurge"; "close": "close"; }, never, never, true, never>;
}
