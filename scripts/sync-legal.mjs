import { createRequire } from "node:module";
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Genera `src/lib/foundation/legal/legal.content.ts` desde la fuente de verdad
 * del backend (`nemkit/src/modules/foundation/legal/legal.content.js`).
 *
 * El texto se empaqueta con el frontend para que el registro y las páginas
 * legales no consulten la API. Al cambiar el texto hay que subir
 * `LEGAL_VERSION` en `nemkit` y volver a ejecutar este script.
 *
 * Uso (con `nemkit` clonado junto a este repo): `npm run sync-legal`.
 */
const require = createRequire(import.meta.url);
const here = path.dirname(fileURLToPath(import.meta.url));
const source = path.resolve(
  here,
  "../../nemkit/src/modules/foundation/legal/legal.content.js",
);
const constants = path.resolve(
  here,
  "../../nemkit/src/modules/foundation/legal/legal.constants.js",
);
const target = path.resolve(
  here,
  "../src/lib/foundation/legal/legal.content.ts",
);

if (!fs.existsSync(source) || !fs.existsSync(constants)) {
  console.error(`No se encontró la fuente legal en ${source}`);
  console.error("Clona nemkit junto a este repo antes de sincronizar.");
  process.exit(1);
}

const { LEGAL_DOCUMENTS } = require(source);
const { LEGAL_VERSION, LEGAL_CONTACT_EMAIL } = require(constants);

const documents = JSON.parse(JSON.stringify(LEGAL_DOCUMENTS));
const terms = documents.find((document) => document.type === "terms");
const privacy = documents.find((document) => document.type === "privacy");

const versions = {
  termsVersion: terms.version,
  privacyVersion: privacy.version,
  termsSlug: terms.slug,
  privacySlug: privacy.slug,
  updatedAt: LEGAL_VERSION,
};

const header = `/**
 * Textos legales de NemKit, empaquetados con el frontend.
 *
 * ARCHIVO GENERADO por scripts/sync-legal.mjs desde
 * \`nemkit/src/modules/foundation/legal/legal.content.js\`. No editar a mano.
 *
 * No se consulta al backend para mostrarlos: la copia vive aquí para que el
 * registro y las páginas legales funcionen sin red. Al cambiar el texto se
 * actualiza \`LEGAL_VERSION\` en el backend y se regenera este archivo; la
 * versión enviada en el registro debe coincidir con la que exige el backend.
 */
`;

const body = `export const LEGAL_UPDATED_AT = ${JSON.stringify(LEGAL_VERSION)};

export const LEGAL_CONTACT_EMAIL = ${JSON.stringify(LEGAL_CONTACT_EMAIL)};

export const LEGAL_DOCUMENTS: readonly LegalDocument[] = ${JSON.stringify(documents, null, 2)};

export const LEGAL_VERSIONS: LegalVersions = ${JSON.stringify(versions, null, 2)};

/** Documento por slug para las páginas públicas. */
export function findLegalDocument(slug: string): LegalDocument | undefined {
  return LEGAL_DOCUMENTS.find((document) => document.slug === slug);
}
`;

const output = `import type { LegalDocument, LegalVersions } from "./legal.types";\n\n${header}\n${body}`;

fs.writeFileSync(target, output);
console.log(`Legal generado en ${target} (${output.length} bytes)`);
