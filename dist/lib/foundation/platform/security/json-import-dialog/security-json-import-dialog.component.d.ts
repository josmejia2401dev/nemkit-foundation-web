import { JsonImportField, JsonImportPreview, JsonImportProgress } from "../security-json-import";
import * as i0 from "@angular/core";
/**
 * Diálogo reutilizable para cargar un JSON y confirmar la importación.
 * La lectura del archivo es local; cada pestaña valida y ejecuta sus llamadas.
 */
export declare class SecurityJsonImportDialogComponent {
    readonly title: import("@angular/core").InputSignal<string>;
    readonly description: import("@angular/core").InputSignal<string>;
    readonly example: import("@angular/core").InputSignal<string>;
    readonly fields: import("@angular/core").InputSignal<JsonImportField[]>;
    readonly preview: import("@angular/core").InputSignal<JsonImportPreview | null>;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly progress: import("@angular/core").InputSignal<JsonImportProgress | null>;
    readonly error: import("@angular/core").InputSignal<string>;
    readonly parsed: import("@angular/core").OutputEmitterRef<unknown>;
    readonly reset: import("@angular/core").OutputEmitterRef<void>;
    readonly confirm: import("@angular/core").OutputEmitterRef<void>;
    readonly close: import("@angular/core").OutputEmitterRef<void>;
    readonly fileName: import("@angular/core").WritableSignal<string>;
    readonly fileError: import("@angular/core").WritableSignal<string>;
    readonly copied: import("@angular/core").WritableSignal<boolean>;
    onFile(event: Event): void;
    copyExample(): Promise<void>;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityJsonImportDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityJsonImportDialogComponent, "app-security-json-import-dialog", never, { "title": { "alias": "title"; "required": true; "isSignal": true; }; "description": { "alias": "description"; "required": false; "isSignal": true; }; "example": { "alias": "example"; "required": false; "isSignal": true; }; "fields": { "alias": "fields"; "required": false; "isSignal": true; }; "preview": { "alias": "preview"; "required": false; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; "progress": { "alias": "progress"; "required": false; "isSignal": true; }; "error": { "alias": "error"; "required": false; "isSignal": true; }; }, { "parsed": "parsed"; "reset": "reset"; "confirm": "confirm"; "close": "close"; }, never, never, true, never>;
}
