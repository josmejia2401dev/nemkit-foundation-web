import { SecurityAudit } from "@foundation/foundation/platform/security/security.service";
import * as i0 from "@angular/core";
export type SecurityBlockScope = "email" | "domain" | "ip" | "subnet";
export interface SecurityBlockRequest {
    value: string;
    kind: "email" | "domain" | "ip" | "cidr";
    reason: string;
    notes?: string;
}
/** Formulario para bloquear el correo, dominio, IP o subred de un intento. */
export declare class SecurityAuditBlockDialogComponent {
    readonly target: import("@angular/core").InputSignal<SecurityAudit>;
    readonly reasons: {
        value: string;
        label: string;
    }[];
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly error: import("@angular/core").InputSignal<string>;
    readonly submitBlock: import("@angular/core").OutputEmitterRef<SecurityBlockRequest>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    scope: SecurityBlockScope;
    reason: string;
    notes: string;
    value(): string;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAuditBlockDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAuditBlockDialogComponent, "app-security-audit-block-dialog", never, { "target": { "alias": "target"; "required": true; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; "error": { "alias": "error"; "required": false; "isSignal": true; }; }, { "submitBlock": "submitBlock"; "close": "close"; }, never, never, true, never>;
}
