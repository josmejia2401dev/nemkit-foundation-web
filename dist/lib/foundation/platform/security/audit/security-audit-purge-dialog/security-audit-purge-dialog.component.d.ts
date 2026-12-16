import * as i0 from "@angular/core";
/**
 * Confirmación de limpieza manual de intentos. Exige escribir PURGAR para
 * evitar borrados accidentales.
 */
export declare class SecurityAuditPurgeDialogComponent {
    readonly mode: import("@angular/core").InputSignal<"selected" | "all" | "older">;
    readonly count: import("@angular/core").InputSignal<number>;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly error: import("@angular/core").InputSignal<string>;
    readonly confirm: import("@angular/core").OutputEmitterRef<number | undefined>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    readonly confirmation: import("@angular/core").WritableSignal<string>;
    olderDays: number;
    canConfirm(): boolean;
    modeIsOlder(): boolean;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditPurgeDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditPurgeDialogComponent, "app-security-audit-purge-dialog", never, { "mode": { "alias": "mode"; "required": true; "isSignal": true; }; "count": { "alias": "count"; "required": false; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; "error": { "alias": "error"; "required": false; "isSignal": true; }; }, { "confirm": "confirm"; "close": "close"; }, never, never, true, never>;
}
