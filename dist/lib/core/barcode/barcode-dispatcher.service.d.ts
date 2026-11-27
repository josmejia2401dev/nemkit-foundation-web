import { BarcodeScan, BarcodeScanHandler } from "./barcode.types";
import * as i0 from "@angular/core";
/**
 * Enruta los escaneos al último handler registrado (el contexto activo).
 * El servicio no conoce productos, ventas ni ninguna otra pantalla: solo
 * entrega códigos a quien esté escuchando.
 */
export declare class BarcodeDispatcherService {
    private readonly handlers;
    private readonly stack;
    private nextId;
    /** Registra un handler y devuelve la función para desregistrarlo. */
    register(handler: BarcodeScanHandler): () => void;
    unregister(id: number): void;
    /** `true` si algún handler consumió el escaneo. */
    dispatch(scan: BarcodeScan): boolean;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeDispatcherService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BarcodeDispatcherService>;
}
