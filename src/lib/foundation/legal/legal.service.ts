import { Injectable, inject } from "@angular/core";
import { Observable, of, throwError } from "rxjs";
import { ApiResponse, ApiService } from "@foundation/core/services/api.service";
import {
  LEGAL_DOCUMENTS,
  LEGAL_VERSIONS,
  findLegalDocument,
} from "./legal.content";
import type {
  LegalConsent,
  LegalDocument,
  LegalDocumentsResponse,
  LegalDocumentSummary,
} from "./legal.types";

export * from "./legal.types";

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

/** Resúmenes para el índice local; el contenido completo no se pide al backend. */
function localSummaries(): LegalDocumentSummary[] {
  return LEGAL_DOCUMENTS.map(({ sections, notice, ...summary }) => summary);
}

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
@Injectable({ providedIn: "root" })
export class LegalService {
  private api = inject(ApiService);

  /** Índice local de documentos vigentes + versiones que exige el registro. */
  documents(): Observable<ApiResponse<LegalDocumentsResponse>> {
    return of({
      success: true,
      message: "OK",
      data: { documents: localSummaries(), current: LEGAL_VERSIONS },
    });
  }

  /** Documento completo local (`terminos`, `privacidad`). */
  document(slug: string): Observable<ApiResponse<LegalDocument>> {
    const document = findLegalDocument(slug);
    if (!document) {
      return throwError(() => new Error(`Legal document not found: ${slug}`));
    }
    return of({ success: true, message: "OK", data: document });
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
