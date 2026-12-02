import { OnInit } from "@angular/core";
import { NgForm } from "@angular/forms";
import { TurnstileWidgetComponent } from "@foundation/shared/security/turnstile/turnstile-widget.component";
import { LegalVersions } from "@foundation/foundation/legal/legal.service";
import * as i0 from "@angular/core";
export declare class RegisterComponent implements OnInit {
    private api;
    private readonly silent;
    private router;
    private store;
    private roleHome;
    private readonly config;
    private readonly legal;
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
    /** Versiones publicadas que el usuario está aceptando. */
    readonly legalVersions: import("@angular/core").WritableSignal<LegalVersions | null>;
    acceptedTerms: boolean;
    marketingConsent: boolean;
    ngOnInit(): void;
    /**
     * Las versiones salen del contenido legal empaquetado con el frontend; no se
     * consulta al backend para mostrarlo. Se envían en el registro para que el
     * backend rechace (409) una aceptación de una versión vieja.
     */
    private loadLegalVersions;
    get captchaRequired(): boolean;
    onSubmit(form: NgForm): Promise<void>;
    /**
     * Obtiene el token de Turnstile. En modo `execute` el widget no resuelve el
     * reto al montarse: se lanza aquí, cuando el usuario ya envió el formulario.
     * Si el reto falla o se cancela se devuelve vacío y el registro se detiene.
     */
    private resolveTurnstileToken;
    static ɵfac: i0.ɵɵFactoryDeclaration<RegisterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RegisterComponent, "app-register", never, {}, {}, never, never, true, never>;
}
