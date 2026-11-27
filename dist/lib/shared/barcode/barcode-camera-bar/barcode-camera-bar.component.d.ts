import { EventEmitter, OnChanges, SimpleChanges } from "@angular/core";
import * as i0 from "@angular/core";
export declare class BarcodeCameraBarComponent implements OnChanges {
    private readonly camera;
    private readonly destroyRef;
    private readonly videoRef;
    readonly label: import("@angular/core").InputSignal<string>;
    /** Texto visible junto al icono cuando `withLabel` está activo. */
    readonly text: import("@angular/core").InputSignal<string>;
    /** Muestra texto junto al icono en vez de un botón solo-icono. */
    readonly withLabel: import("@angular/core").InputSignal<boolean>;
    /** Oculta el botón cuando otro componente abre la cámara por nosotros. */
    readonly showTrigger: import("@angular/core").InputSignal<boolean>;
    /** Cambiar el token abre la cámara (usado por el icono del topbar). */
    openToken: number;
    readonly supported: import("@angular/core").WritableSignal<boolean>;
    readonly open: import("@angular/core").WritableSignal<boolean>;
    readonly starting: import("@angular/core").WritableSignal<boolean>;
    readonly error: import("@angular/core").WritableSignal<string | null>;
    scanned: EventEmitter<string>;
    private stopCamera;
    constructor();
    ngOnChanges(changes: SimpleChanges): void;
    start(): void;
    close(): void;
    closeWhenHidden(): void;
    private attach;
    private onCode;
    private stop;
    private messageFor;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeCameraBarComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeCameraBarComponent, "app-barcode-camera-bar", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; "text": { "alias": "text"; "required": false; "isSignal": true; }; "withLabel": { "alias": "withLabel"; "required": false; "isSignal": true; }; "showTrigger": { "alias": "showTrigger"; "required": false; "isSignal": true; }; "openToken": { "alias": "openToken"; "required": false; }; }, { "scanned": "scanned"; }, never, never, true, never>;
}
