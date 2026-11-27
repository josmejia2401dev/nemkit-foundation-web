/** Motivos de cancelación de un pedido (deben coincidir con el backend). */
export type CancelReason = "customer_left" | "order_error" | "out_of_stock" | "customer_changed" | "other";
export declare const CANCEL_REASONS: Array<{
    value: CancelReason;
    label: string;
}>;
export declare function cancelReasonLabel(value: string | undefined | null): string;
