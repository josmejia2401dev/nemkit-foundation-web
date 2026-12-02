import * as i0 from "@angular/core";
/** Confirmación de bloqueo en lote de los intentos seleccionados. */
export declare class SecurityAuditBulkDialogComponent {
    readonly count: import("@angular/core").InputSignal<number>;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly error: import("@angular/core").InputSignal<string>;
    readonly submitBulk: import("@angular/core").OutputEmitterRef<boolean>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    includeSubnet: boolean;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditBulkDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditBulkDialogComponent, "app-security-audit-bulk-dialog", never, { "count": { "alias": "count"; "required": true; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; "error": { "alias": "error"; "required": false; "isSignal": true; }; }, { "submitBulk": "submitBulk"; "close": "close"; }, never, never, true, never>;
}
