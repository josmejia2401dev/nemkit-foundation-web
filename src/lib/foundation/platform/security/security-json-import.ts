/** Utilidades compartidas por la importación JSON del panel de seguridad. */

export const JSON_IMPORT_MAX_ITEMS = 500;

export interface JsonImportPreview {
  valid: number;
  invalid: number;
  errors: string[];
  sample: string[];
}

export interface JsonImportProgress {
  done: number;
  total: number;
}

/** Campo del JSON que se muestra como leyenda en el diálogo de importación. */
export interface JsonImportField {
  name: string;
  required?: boolean;
  detail: string;
}

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Formato único: `{ defaults?, items: [...] }`.
 *
 * Cada elemento de `items` es un objeto (`{ "value": "..." }` o
 * `{ "code": "..." }` según la lista); `defaults` aporta valores comunes y cada
 * elemento puede sobrescribirlos. No se aceptan arreglos raíz ni texto suelto.
 */
export function readImportPayload(payload: unknown): {
  defaults: Record<string, unknown>;
  items: Record<string, unknown>[];
} {
  if (!isRecord(payload)) {
    throw new Error('El JSON debe ser un objeto con la clave "items".');
  }
  const items = payload["items"];
  if (!Array.isArray(items)) {
    throw new Error('El JSON debe incluir un arreglo en "items".');
  }
  if (items.length > JSON_IMPORT_MAX_ITEMS) {
    throw new Error(`El archivo supera el máximo de ${JSON_IMPORT_MAX_ITEMS} elementos.`);
  }
  if (items.some((item) => !isRecord(item))) {
    throw new Error('Cada elemento de "items" debe ser un objeto; no se aceptan textos sueltos.');
  }

  const defaults = isRecord(payload["defaults"]) ? payload["defaults"] : {};
  return { defaults, items: items as Record<string, unknown>[] };
}

/** Texto recortado; evita enviar undefined o "null" al backend. */
export function importText(value: unknown): string {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

export function buildImportPreview(values: string[], errors: string[]): JsonImportPreview {
  return {
    valid: values.length,
    invalid: errors.length,
    errors: errors.slice(0, 8),
    sample: values.slice(0, 4),
  };
}

/**
 * Ejecuta las creaciones con concurrencia acotada. No aborta el lote cuando un
 * elemento falla: devuelve los errores para que el panel los muestre.
 */
export async function runImportBatch<T>(
  items: T[],
  concurrency: number,
  worker: (item: T) => Promise<unknown>,
  onProgress: (done: number, total: number) => void,
): Promise<string[]> {
  const failures: string[] = [];
  let cursor = 0;
  let done = 0;

  const run = async (): Promise<void> => {
    while (true) {
      const index = cursor;
      cursor += 1;
      if (index >= items.length) return;
      try {
        await worker(items[index]);
      } catch (error) {
        failures.push(`${index + 1}. ${errorMessage(error)}`);
      }
      done += 1;
      onProgress(done, items.length);
    }
  };

  const runners = Array.from(
    { length: Math.max(1, Math.min(concurrency, items.length)) },
    () => run(),
  );
  await Promise.all(runners);
  return failures;
}

export function errorMessage(error: unknown): string {
  if (isRecord(error) && isRecord(error["error"]) && typeof error["error"]["message"] === "string") {
    return error["error"]["message"];
  }
  if (error instanceof Error && error.message) return error.message;
  return "Error desconocido";
}
