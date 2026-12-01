import type { LegalDocument, LegalVersions } from "./legal.types";
/**
 * Textos legales de NemKit, empaquetados con el frontend.
 *
 * ARCHIVO GENERADO por scripts/sync-legal.mjs desde
 * `nemkit/src/modules/foundation/legal/legal.content.js`. No editar a mano.
 *
 * No se consulta al backend para mostrarlos: la copia vive aquí para que el
 * registro y las páginas legales funcionen sin red. Al cambiar el texto se
 * actualiza `LEGAL_VERSION` en el backend y se regenera este archivo; la
 * versión enviada en el registro debe coincidir con la que exige el backend.
 */
export declare const LEGAL_UPDATED_AT = "2026-11-27";
export declare const LEGAL_CONTACT_EMAIL = "nemkit.local@gmail.com";
export declare const LEGAL_DOCUMENTS: readonly LegalDocument[];
export declare const LEGAL_VERSIONS: LegalVersions;
/** Documento por slug para las páginas públicas. */
export declare function findLegalDocument(slug: string): LegalDocument | undefined;
