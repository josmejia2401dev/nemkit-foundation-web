import { Observable } from "rxjs";
import { ApiResponse } from "../../core/services/api.service";
import * as i0 from "@angular/core";
export type LegalDocumentType = "terms" | "privacy";
export interface LegalSection {
    id: string;
    title: string;
    paragraphs?: string[];
    bullets?: string[];
    /** Párrafos que van después de las viñetas (p. ej. cierre de la sección). */
    paragraphsAfter?: string[];
}
export interface LegalDocumentSummary {
    slug: string;
    type: LegalDocumentType;
    title: string;
    /** Fecha de publicación del documento (`YYYY-MM-DD`). */
    version: string;
    updatedAt: string;
    summary: string;
}
export interface LegalDocument extends LegalDocumentSummary {
    notice?: string;
    sections: LegalSection[];
}
export interface LegalVersions {
    termsVersion: string;
    privacyVersion: string;
    termsSlug: string;
    privacySlug: string;
    updatedAt: string;
}
export interface LegalDocumentsResponse {
    documents: LegalDocumentSummary[];
    current: LegalVersions;
}
export interface LegalConsent {
    userId: number;
    acceptedTerms: boolean;
    acceptedPrivacy: boolean;
    acceptedAt: string | null;
    termsVersion: string | null;
    privacyVersion: string | null;
    marketingConsent: boolean;
    marketingConsentUpdatedAt: string | null;
    current: LegalVersions;
    needsAcceptance: boolean;
}
/** Formatea una fecha ISO (`YYYY-MM-DD` o completa) sin desfase de zona horaria. */
export declare function formatLegalDate(value: string | null | undefined): string;
/** Contrato del módulo legal transversal: documentos públicos y consentimiento. */
export declare class LegalService {
    private api;
    /** Índice de documentos vigentes + versiones que exige el registro. */
    documents(): Observable<ApiResponse<LegalDocumentsResponse>>;
    /** Documento completo (`terminos`, `privacidad`). */
    document(slug: string): Observable<ApiResponse<LegalDocument>>;
    /** Consentimiento del usuario autenticado. */
    consent(): Observable<ApiResponse<LegalConsent>>;
    /** Autorización opcional de comunicaciones comerciales. */
    updateMarketingConsent(marketingConsent: boolean): Observable<ApiResponse<LegalConsent>>;
    static ɵfac: i0.ɵɵFactoryDeclaration<LegalService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LegalService>;
}
