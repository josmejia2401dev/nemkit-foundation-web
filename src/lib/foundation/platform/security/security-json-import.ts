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

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

/**
 * Acepta un arreglo raíz o `{ defaults, items }`. También admite `values` y
 * `codes` como alias de `items` para archivos simples.
 */
export function readImportPayload(payload: unknown): {
  defaults: Record<string, unknown>;
  items: unknown[];
} {
  if (Array.isArray(payload)) return { defaults: {}, items: payload };
  if (!isRecord(payload)) {
    throw new Error("El JSON debe ser un arreglo o un objeto con la clave items.");
  }

  const items = [payload["items"], payload["values"], payload["codes"]]
    .find((value) => Array.isArray(value)) as unknown[] | undefined;
  if (!items) {
    throw new Error("El JSON debe incluir un arreglo en items (o values/codes).");
  }
  if (items.length > JSON_IMPORT_MAX_ITEMS) {
    throw new Error(`El archivo supera el máximo de ${JSON_IMPORT_MAX_ITEMS} elementos.`);
  }

  const defaults = isRecord(payload["defaults"]) ? payload["defaults"] : {};
  return { defaults, items };
}

/** Texto recortado; evita enviar undefined o "null" al backend. */
export function importText(value: unknown): string {
  if (value === undefined || value === null) return "";
  return String(value).trim();
}

/** Fecha ISO o null; undefined significa "no enviar el campo". */
export function importDate(value: unknown, label: string): string | null | undefined {
  if (value === undefined) return undefined;
  if (value === null || value === "") return null;
  const date = new Date(String(value));
  if (Number.isNaN(date.getTime())) throw new Error(`${label}: fecha inválida`);
  return date.toISOString();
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
