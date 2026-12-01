import { OnInit } from "@angular/core";
import { LegalConsent } from "./legal.service";
import * as i0 from "@angular/core";
/**
 * Tarjeta reutilizable para que el usuario consulte la versión aceptada y
 * revoque o autorice las comunicaciones comerciales (Ley 1581 de 2012, derecho
 * a revocar la autorización). No modifica la aceptación de los términos.
 */
export declare class LegalConsentCardComponent implements OnInit {
    private legal;
    private notifications;
    readonly consent: import("@angular/core").WritableSignal<LegalConsent | null>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string | null>;
    marketingConsent: boolean;
    ngOnInit(): void;
    load(): void;
    save(): void;
    get dirty(): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<LegalConsentCardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LegalConsentCardComponent, "app-legal-consent-card", never, {}, {}, never, never, true, never>;
}
