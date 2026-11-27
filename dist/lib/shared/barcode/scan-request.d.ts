/**
 * Pedido de escaneo hacia un diálogo. `seq` numera la petición porque el mismo
 * código puede escanearse dos veces seguidas: el contador fuerza el reenvío.
 */
export interface ScanRequest {
    code: string;
    seq: number;
}
export declare const EMPTY_SCAN: ScanRequest;
export declare function nextScan(current: ScanRequest, code: string): ScanRequest;
