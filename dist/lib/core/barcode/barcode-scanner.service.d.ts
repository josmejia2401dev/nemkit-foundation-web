import { OnDestroy } from "@angular/core";
import { BarcodeScan } from "./barcode.types";
import * as i0 from "@angular/core";
export type BarcodeScannerState = "active" | "configured" | "idle" | "off";
/**
 * Escucha la pistola USB/Bluetooth en modo HID keyboard. Los caracteres llegan
 * como teclado; se detectan por velocidad y terminador para no confundirlos con
 * la escritura humana. Emite códigos y deja que el dispatcher decida qué hacer.
 */
export declare class BarcodeScannerService implements OnDestroy {
    private readonly document;
    private readonly configService;
    private readonly dispatcher;
    private readonly scansSubject;
    readonly scans$: import("rxjs").Observable<BarcodeScan>;
    /** Actividad reciente (para el icono verde del header). */
    readonly recent: import("@angular/core").WritableSignal<boolean>;
    readonly state: import("@angular/core").Signal<BarcodeScannerState>;
    private buffer;
    private gaps;
    private lastKeyAt;
    private settleTimer;
    private activityTimer;
    private snapshot;
    private suspendDispatch;
    private terminatorUntil;
    private audioContext;
    constructor();
    ngOnDestroy(): void;
    /**
     * Desvía los escaneos al diálogo de prueba sin ejecutar la acción de la
     * pantalla. El diálogo sigue recibiendo los códigos por `scans$`.
     */
    setDispatchSuspended(suspended: boolean): void;
    private readonly onKeyDown;
    /**
     * Cierra la secuencia. Devuelve `true` si se trató de un escaneo válido.
     */
    private finalize;
    private qualifies;
    private normalize;
    private scheduleSettle;
    private clearSettleTimer;
    private resetBuffer;
    private captureSnapshot;
    private restoreSnapshot;
    private isIgnored;
    private emit;
    private feedback;
    private playBeep;
    private markRecent;
    private readLastActivity;
    private persistActivity;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeScannerService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BarcodeScannerService>;
}
