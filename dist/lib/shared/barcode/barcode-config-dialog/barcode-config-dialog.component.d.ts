import { EventEmitter, OnChanges, OnDestroy, SimpleChanges } from "@angular/core";
import { BarcodeConfig, BarcodeTerminator } from "@foundation/core/barcode/barcode-config.service";
import * as i0 from "@angular/core";
export declare class BarcodeConfigDialogComponent implements OnChanges, OnDestroy {
    private readonly configService;
    private readonly scannerService;
    private readonly destroyRef;
    visible: boolean;
    visibleChange: EventEmitter<boolean>;
    readonly config: import("@angular/core").Signal<BarcodeConfig>;
    readonly sensitivities: import("@nemkit/foundation-web").BarcodeSensitivity[];
    readonly sensitivity: import("@angular/core").Signal<"high" | "medium" | "low">;
    readonly testCode: import("@angular/core").WritableSignal<string | null>;
    readonly statusLabel: import("@angular/core").Signal<"Pistola activa · escaneo detectado hace poco" | "Configurada · sin actividad reciente" | "Captura global desactivada" | "Sin actividad todavía">;
    readonly statusTone: import("@angular/core").Signal<import("@nemkit/foundation-web").BarcodeScannerState>;
    constructor();
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    update(patch: Partial<BarcodeConfig>): void;
    updateTerminator(value: BarcodeTerminator): void;
    setSensitivity(value: string): void;
    reset(): void;
    close(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BarcodeConfigDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BarcodeConfigDialogComponent, "app-barcode-config-dialog", never, { "visible": { "alias": "visible"; "required": false; }; }, { "visibleChange": "visibleChange"; }, never, never, true, never>;
}
