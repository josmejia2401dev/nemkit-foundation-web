import * as i0 from "@angular/core";
export type BarcodeTerminator = "enter" | "tab" | "any";
export interface BarcodeConfig {
    /** Captura global de la pistola HID. */
    enabled: boolean;
    /** Longitud mínima del código para considerarlo un escaneo. */
    minLength: number;
    /** Tiempo máximo entre teclas consecutivas. */
    maxKeyGapMs: number;
    /** Tiempo promedio máximo de la secuencia completa. */
    maxAverageGapMs: number;
    /** Tecla que cierra el escaneo. */
    terminator: BarcodeTerminator;
    /** Prefijo que la pistola agrega al código (se elimina). */
    prefix: string;
    /** Sufijo que la pistola agrega al código (se elimina). */
    suffix: string;
    /** Emitir un tono corto al detectar un escaneo. */
    beep: boolean;
    /** Vibrar en dispositivos compatibles al detectar un escaneo. */
    vibrate: boolean;
}
export interface BarcodeSensitivity {
    value: "high" | "medium" | "low";
    label: string;
    minLength: number;
    maxKeyGapMs: number;
    maxAverageGapMs: number;
}
export declare const BARCODE_SENSITIVITIES: BarcodeSensitivity[];
/** Ajustes de captura HID persistidos por dispositivo. */
export declare class BarcodeConfigService {
    private readonly state;
    private readonly custom;
    readonly config: import("@angular/core").Signal<BarcodeConfig>;
    readonly customized: import("@angular/core").Signal<boolean>;
    update(patch: Partial<BarcodeConfig>): void;
    applySensitivity(value: BarcodeSensitivity["value"]): void;
    /** Sensibilidad que coincide con los umbrales actuales (o "medium"). */
    sensitivity(): BarcodeSensitivity["value"];
    reset(): void;
    private sanitize;
    private clamp;
    private readConfig;
    private readCustomized;
    private persist;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeConfigService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BarcodeConfigService>;
}
