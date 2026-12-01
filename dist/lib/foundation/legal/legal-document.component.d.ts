import { LegalDocument, formatLegalDate } from "./legal.service";
import * as i0 from "@angular/core";
/**
 * Página pública que renderiza un documento legal desde la API. La fuente de
 * verdad está en `nemkit`, así la versión que se muestra es la que el backend
 * exige aceptar y no puede desincronizarse del registro.
 */
export declare class LegalDocumentComponent {
    private route;
    private location;
    private legal;
    readonly slug: import("@angular/core").WritableSignal<string>;
    readonly document: import("@angular/core").WritableSignal<LegalDocument | null>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string | null>;
    readonly formatDate: typeof formatLegalDate;
    constructor();
    load(): void;
    back(): void;
    print(): void;
    get counterpart(): {
        slug: string;
        label: string;
    };
    static ɵfac: i0.ɵɵFactoryDeclaration<LegalDocumentComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LegalDocumentComponent, "app-legal-document", never, {}, {}, never, never, true, never>;
}
