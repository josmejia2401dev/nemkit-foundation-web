import { ApiEndpointConfig, ProbeResult } from './backend-endpoint.policy';
/**
 * Probe de disponibilidad real contra `/ready`.
 *
 * Usa `fetch` + `AbortController` a propósito: no pasa por interceptores, ni
 * por el spinner, ni por los toasts, y permite un timeout real por nodo. Al ser
 * un GET simple con `Accept: application/json` no dispara preflight CORS.
 */
export declare function probeEndpoint(endpoint: ApiEndpointConfig, timeoutMs: number): Promise<ProbeResult>;
