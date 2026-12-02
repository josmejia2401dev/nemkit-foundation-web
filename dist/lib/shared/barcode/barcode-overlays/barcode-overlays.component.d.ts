import { BarcodeToolsService } from "@foundation/core/barcode/barcode-tools.service";
import * as i0 from "@angular/core";
/**
 * Ventanas compartidas de escaneo. Se montan en la raíz del shell (no dentro
 * del topbar) para que la cámara y el diálogo queden por encima de la barra
 * móvil y de cualquier otro contexto de apilado.
 */
export declare class BarcodeOverlaysComponent {
    private readonly dispatcher;
    private readonly notifications;
    readonly tools: BarcodeToolsService;
    /** La cámara del header entrega el código al contexto activo. */
    onCameraScanned(code: string): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeOverlaysComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeOverlaysComponent, "app-barcode-overlays", never, {}, {}, never, never, true, never>;
}
