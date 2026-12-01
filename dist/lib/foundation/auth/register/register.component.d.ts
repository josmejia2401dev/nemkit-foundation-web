import { OnInit } from "@angular/core";
import { TurnstileWidgetComponent } from "../../../shared/security/turnstile/turnstile-widget.component";
import { LegalVersions } from "../../legal/legal.service";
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
     * Si la consulta falla no se bloquea el registro: el backend registra la
     * versión vigente y el usuario igualmente vio los enlaces a los documentos.
     */
    private loadLegalVersions;
    get captchaRequired(): boolean;
    onSubmit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RegisterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RegisterComponent, "app-register", never, {}, {}, never, never, true, never>;
}
