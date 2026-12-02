import { Observable } from "rxjs";
import { ApiResponse } from "@foundation/core/services/api.service";
import type { LegalConsent, LegalDocument, LegalDocumentsResponse } from "./legal.types";
import * as i0 from "@angular/core";
export * from "./legal.types";
/** Formatea una fecha ISO (`YYYY-MM-DD` o completa) sin desfase de zona horaria. */
export declare function formatLegalDate(value: string | null | undefined): string;
/**
 * Contrato del módulo legal transversal.
 *
 * El texto de Términos y Condiciones y de la Política de Tratamiento de Datos
 * viaja empaquetado con el frontend (`legal.content.ts`): las páginas públicas
 * y el registro no consultan al backend para mostrarlo.
 *
 * El consentimiento sí es estado del usuario y se consulta/actualiza por API
 * cuando hay sesión.
 */
export declare class LegalService {
    private api;
    /** Índice local de documentos vigentes + versiones que exige el registro. */
    documents(): Observable<ApiResponse<LegalDocumentsResponse>>;
    /** Documento completo local (`terminos`, `privacidad`). */
    document(slug: string): Observable<ApiResponse<LegalDocument>>;
    /** Consentimiento del usuario autenticado. */
    consent(): Observable<ApiResponse<LegalConsent>>;
    /** Autorización opcional de comunicaciones comerciales. */
    updateMarketingConsent(marketingConsent: boolean): Observable<ApiResponse<LegalConsent>>;
    static ɵfac: i0.ɵɵFactoryDeclaration<LegalService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LegalService>;
}
