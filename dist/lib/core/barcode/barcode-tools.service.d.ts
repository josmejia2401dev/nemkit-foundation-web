import * as i0 from "@angular/core";
/**
 * Estado de UI compartido entre el icono del topbar y las ventanas de escaneo.
 * Vive fuera del layout para que la cámara y el diálogo se pinten por encima de
 * cualquier contexto de apilado (topbar, barra móvil, diálogos de página).
 */
export declare class BarcodeToolsService {
    readonly configOpen: import("@angular/core").WritableSignal<boolean>;
    /** Cada incremento pide abrir la cámara del overlay. */
    readonly cameraToken: import("@angular/core").WritableSignal<number>;
    openConfig(): void;
    setConfigOpen(open: boolean): void;
    requestCamera(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeToolsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BarcodeToolsService>;
}
