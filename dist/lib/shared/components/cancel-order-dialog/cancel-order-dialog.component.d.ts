import { CancelReason } from "@foundation/shared/cancel-reasons";
import * as i0 from "@angular/core";
export interface CancelOrderResult {
    reason: CancelReason;
    note: string;
}
/**
 * Diálogo para cancelar un pedido/venta con un motivo predefinido y una nota
 * opcional (obligatoria cuando el motivo es "Otro"). Reutilizable en cocina y
 * en la pantalla de ventas.
 */
export declare class CancelOrderDialogComponent {
    readonly title: import("@angular/core").InputSignal<string>;
    readonly confirm: import("@angular/core").OutputEmitterRef<CancelOrderResult>;
    readonly cancel: import("@angular/core").OutputEmitterRef<void>;
    readonly reasons: {
        value: CancelReason;
        label: string;
    }[];
    reason: import("@angular/core").WritableSignal<CancelReason | null>;
    note: import("@angular/core").WritableSignal<string>;
    canConfirm(): boolean;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<CancelOrderDialogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CancelOrderDialogComponent, "app-cancel-order-dialog", never, { "title": { "alias": "title"; "required": false; "isSignal": true; }; }, { "confirm": "confirm"; "cancel": "cancel"; }, never, never, true, never>;
}
