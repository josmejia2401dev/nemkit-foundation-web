import * as i0 from "@angular/core";
/**
 * Iconos del topbar. Solo abren las ventanas compartidas; las ventanas viven en
 * `<app-barcode-overlays>` para escapar del contexto de apilado del topbar.
 */
export declare class BarcodeStatusComponent {
    private readonly scanner;
    private readonly camera;
    private readonly tools;
    readonly state: import("@angular/core").Signal<import("@nemkit/foundation-web").BarcodeScannerState>;
    readonly cameraSupported: import("@angular/core").WritableSignal<boolean>;
    readonly scannerTitle: import("@angular/core").Signal<"Pistola de códigos activa · clic para configurar o probar" | "Pistola configurada sin actividad reciente · clic para probar" | "Captura de pistola desactivada · clic para activar" | "Conectar o probar la pistola de códigos">;
    openConfig(): void;
    openCamera(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeStatusComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeStatusComponent, "app-barcode-status", never, {}, {}, never, never, true, never>;
}
