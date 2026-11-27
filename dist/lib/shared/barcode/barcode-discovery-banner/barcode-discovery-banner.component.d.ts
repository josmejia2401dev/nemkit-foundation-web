import * as i0 from "@angular/core";
/**
 * Aviso descartable que hace visible el escaneo (pistola o cámara). Aparece una
 * sola vez por navegador y desaparece cuando el escáner ya está en uso.
 */
export declare class BarcodeDiscoveryBannerComponent {
    private readonly scanner;
    private readonly tools;
    private readonly dismissed;
    /** El banner sobra si la pistola ya está activa o configurada. */
    private readonly scannerReady;
    readonly visible: import("@angular/core").Signal<boolean>;
    testCamera(): void;
    openConfig(): void;
    dismiss(): void;
    private readDismissed;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeDiscoveryBannerComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeDiscoveryBannerComponent, "app-barcode-discovery-banner", never, {}, {}, never, never, true, never>;
}
