import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { ApiResponse, ApiService } from "../../core/services/api.service";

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

const MONTHS_ES = [
  "enero",
  "febrero",
  "marzo",
  "abril",
  "mayo",
  "junio",
  "julio",
  "agosto",
  "septiembre",
  "octubre",
  "noviembre",
  "diciembre",
];

/** Formatea una fecha ISO (`YYYY-MM-DD` o completa) sin desfase de zona horaria. */
export function formatLegalDate(value: string | null | undefined): string {
  if (!value) return "";
  const [year, month, day] = value.slice(0, 10).split("-").map(Number);
  if (!year || !month || !day) return value;
  return `${day} de ${MONTHS_ES[month - 1] ?? ""} de ${year}`.trim();
}

/** Contrato del módulo legal transversal: documentos públicos y consentimiento. */
@Injectable({ providedIn: "root" })
export class LegalService {
  private api = inject(ApiService);

  /** Índice de documentos vigentes + versiones que exige el registro. */
  documents(): Observable<ApiResponse<LegalDocumentsResponse>> {
    return this.api.get("/foundation/legal/documents");
  }

  /** Documento completo (`terminos`, `privacidad`). */
  document(slug: string): Observable<ApiResponse<LegalDocument>> {
    return this.api.get(`/foundation/legal/documents/${slug}`);
  }

  /** Consentimiento del usuario autenticado. */
  consent(): Observable<ApiResponse<LegalConsent>> {
    return this.api.get("/foundation/legal/consent");
  }

  /** Autorización opcional de comunicaciones comerciales. */
  updateMarketingConsent(
    marketingConsent: boolean,
  ): Observable<ApiResponse<LegalConsent>> {
    return this.api.put("/foundation/legal/consent", { marketingConsent });
  }
}
