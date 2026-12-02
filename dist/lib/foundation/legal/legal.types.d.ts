/** Tipos del módulo legal transversal (contenido estático + consentimiento). */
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
export interface LegalConsentEntry {
    accepted: boolean;
    acceptedAt: string | null;
}
export interface LegalConsent {
    userId: number;
    consents: {
        termsAndConditions: LegalConsentEntry;
        personalDataProcessing: LegalConsentEntry;
    };
    termsVersion: string | null;
    privacyVersion: string | null;
    marketingConsent: boolean;
    marketingConsentUpdatedAt: string | null;
    current: LegalVersions;
    needsAcceptance: boolean;
}
