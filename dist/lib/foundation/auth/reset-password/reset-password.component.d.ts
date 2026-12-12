import * as i0 from "@angular/core";
/**
 * Cambio de contraseña con el token del correo. Acepta el token por
 * `?token=…` (enlace) o escrito a mano (correo sin enlace configurado).
 * El modo empresa/empleado sale de la ruta y define el endpoint.
 */
export declare class ResetPasswordComponent {
    private readonly api;
    private readonly silent;
    private readonly route;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    readonly employeeMode: boolean;
    readonly loginPath: string;
    readonly forgotPath: string;
    token: string;
    newPassword: string;
    confirmPassword: string;
    readonly done: import("@angular/core").WritableSignal<boolean>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string | null>;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ResetPasswordComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ResetPasswordComponent, "app-reset-password", never, {}, {}, never, never, true, never>;
}
