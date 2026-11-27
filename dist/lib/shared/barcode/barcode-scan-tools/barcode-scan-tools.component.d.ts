import * as i0 from "@angular/core";
/**
 * Control inline de escaneo para páginas operativas: muestra el estado de la
 * pistola (actividad reciente) y el acceso a la cámara. La pistola HID no se
 * puede detectar como dispositivo desde el navegador; el estado refleja si ha
 * enviado códigos recientemente.
 */
export declare class BarcodeScanToolsComponent {
    private readonly scanner;
    private readonly tools;
    /** Etiqueta accesible del botón de cámara. */
    readonly cameraLabel: import("@angular/core").InputSignal<string>;
    /** Texto visible del botón de cámara. */
    readonly cameraText: import("@angular/core").InputSignal<string>;
    /** Permite ocultar la segunda línea de estado en espacios muy reducidos. */
    readonly showStatusText: import("@angular/core").InputSignal<boolean>;
    readonly scanned: import("@angular/core").OutputEmitterRef<string>;
    readonly state: import("@angular/core").Signal<import("@nemkit/foundation-web").BarcodeScannerState>;
    readonly statusLabel: import("@angular/core").Signal<"Activa" | "Sin actividad" | "Desactivada" | "Escanea">;
    readonly statusTitle: import("@angular/core").Signal<"Pistola activa: escanea un código o haz clic para probarla" | "Pistola configurada sin actividad reciente: haz clic para probarla" | "Pistola desactivada: haz clic para activarla" | "Pistola lista: escanea un código o haz clic para configurarla">;
    openConfig(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeScanToolsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeScanToolsComponent, "app-barcode-scan-tools", never, { "cameraLabel": { "alias": "cameraLabel"; "required": false; "isSignal": true; }; "cameraText": { "alias": "cameraText"; "required": false; "isSignal": true; }; "showStatusText": { "alias": "showStatusText"; "required": false; "isSignal": true; }; }, { "scanned": "scanned"; }, never, never, true, never>;
}
