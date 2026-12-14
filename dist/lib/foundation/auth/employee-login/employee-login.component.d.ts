import { TurnstileWidgetComponent } from "../../../shared/security/turnstile/turnstile-widget.component";
import * as i0 from "@angular/core";
export declare class EmployeeLoginComponent {
    private api;
    private readonly silent;
    private store;
    private router;
    private roleHome;
    private readonly config;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    readonly security: import("@nemkit/foundation-web").FoundationSecurityConfig;
    turnstile?: TurnstileWidgetComponent;
    email: string;
    password: string;
    turnstileToken: import("@angular/core").WritableSignal<string>;
    error: import("@angular/core").WritableSignal<string | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    get captchaRequired(): boolean;
    onSubmit(): Promise<void>;
    /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
    private resolveTurnstileToken;
    static ɵfac: i0.ɵɵFactoryDeclaration<EmployeeLoginComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EmployeeLoginComponent, "app-employee-login", never, {}, {}, never, never, true, never>;
}
