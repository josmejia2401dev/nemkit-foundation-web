import * as i0 from "@angular/core";
/**
 * Solicitud del enlace de recuperación. La misma pantalla atiende a empresas
 * (`/forgot-password`) y a empleados (`/employee/forgot-password`); el modo se
 * deduce de la ruta para no duplicar el formulario.
 */
export declare class ForgotPasswordComponent {
    private readonly api;
    private readonly silent;
    private readonly route;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    readonly employeeMode: boolean;
    readonly loginPath: string;
    email: string;
    readonly sent: import("@angular/core").WritableSignal<boolean>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string | null>;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ForgotPasswordComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ForgotPasswordComponent, "app-forgot-password", never, {}, {}, never, never, true, never>;
}
