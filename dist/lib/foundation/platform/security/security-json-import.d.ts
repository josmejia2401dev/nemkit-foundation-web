/** Utilidades compartidas por la importación JSON del panel de seguridad. */
export declare const JSON_IMPORT_MAX_ITEMS = 500;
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
export declare function isRecord(value: unknown): value is Record<string, unknown>;
/**
 * Formato único: `{ defaults?, items: [...] }`.
 *
 * Cada elemento de `items` es un objeto (`{ "value": "..." }` o
 * `{ "code": "..." }` según la lista); `defaults` aporta valores comunes y cada
 * elemento puede sobrescribirlos. No se aceptan arreglos raíz ni texto suelto.
 */
export declare function readImportPayload(payload: unknown): {
    defaults: Record<string, unknown>;
    items: Record<string, unknown>[];
};
/** Texto recortado; evita enviar undefined o "null" al backend. */
export declare function importText(value: unknown): string;
export declare function buildImportPreview(values: string[], errors: string[]): JsonImportPreview;
/**
 * Ejecuta las creaciones con concurrencia acotada. No aborta el lote cuando un
 * elemento falla: devuelve los errores para que el panel los muestre.
 */
export declare function runImportBatch<T>(items: T[], concurrency: number, worker: (item: T) => Promise<unknown>, onProgress: (done: number, total: number) => void): Promise<string[]>;
export declare function errorMessage(error: unknown): string;
