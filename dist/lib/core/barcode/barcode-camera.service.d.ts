import * as i0 from "@angular/core";
export declare const BARCODE_CAMERA_FORMATS: string[];
export type CameraStop = () => void;
/**
 * Envoltura de la cámara y del detector nativo. No conoce productos: entrega
 * códigos a quien la abra y libera los tracks al detenerse.
 */
export declare class BarcodeCameraService {
    /** Requiere contexto seguro (HTTPS/localhost) y un detector disponible. */
    readonly supported: import("@angular/core").WritableSignal<boolean>;
    /**
     * Abre la cámara, reproduce en `video` y llama `onCode` por cada lectura.
     * Devuelve una función idempotente para cerrar cámara y detector.
     */
    start(video: HTMLVideoElement, onCode: (code: string) => void): Promise<CameraStop>;
    private detectSupport;
    private detectorConstructor;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeCameraService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BarcodeCameraService>;
}
