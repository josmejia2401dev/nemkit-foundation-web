import * as i0 from "@angular/core";
export interface PasswordChange {
    currentPassword: string;
    newPassword: string;
}
/** Diálogo de cambio de contraseña; valida y delega el envío al perfil. */
export declare class ProfilePasswordDialogComponent {
    private readonly notifications;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly submitChange: import("@angular/core").OutputEmitterRef<PasswordChange>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    submit(): void;
    clear(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfilePasswordDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfilePasswordDialogComponent, "app-profile-password-dialog", never, { "saving": { "alias": "saving"; "required": false; "isSignal": true; }; }, { "submitChange": "submitChange"; "close": "close"; }, never, never, true, never>;
}
