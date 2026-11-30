import { TurnstileWidgetComponent } from "../../../shared/security/turnstile/turnstile-widget.component";
import * as i0 from "@angular/core";
export declare class RegisterComponent {
    private api;
    private readonly silent;
    private router;
    private store;
    private roleHome;
    private readonly config;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    readonly security: import("@nemkit/foundation-web").FoundationSecurityConfig;
    turnstile?: TurnstileWidgetComponent;
    fullName: string;
    companyName: string;
    email: string;
    password: string;
    turnstileToken: import("@angular/core").WritableSignal<string>;
    error: import("@angular/core").WritableSignal<string | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    get captchaRequired(): boolean;
    onSubmit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RegisterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RegisterComponent, "app-register", never, {}, {}, never, never, true, never>;
}
