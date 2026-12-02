import { EndpointStatus } from '@foundation/core/http/backend-endpoint.policy';
import * as i0 from "@angular/core";
/**
 * Adaptador Angular del balanceador: expone el nodo activo como signals y
 * entrega `apiUrl` como getter para que cada request se construya contra el
 * nodo vigente en ese instante. Un cambio de nodo nunca afecta al request que
 * ya está en vuelo.
 */
export declare class BackendEndpointService {
    private readonly destroyRef;
    private readonly config;
    readonly status: import("@angular/core").WritableSignal<EndpointStatus>;
    readonly activeName: import("@angular/core").WritableSignal<string>;
    readonly isFallback: import("@angular/core").WritableSignal<boolean>;
    readonly nodeName: import("@angular/core").WritableSignal<string | null>;
    readonly failovers: import("@angular/core").WritableSignal<number>;
    readonly lastCheckedAt: import("@angular/core").WritableSignal<number | null>;
    private readonly balancer;
    constructor();
    /** URL base vigente; se lee en cada request. */
    get apiUrl(): string;
    /** Base conocida que encabeza una URL, o `null` si no pertenece a la API. */
    resolveBase(url: string): string | null;
    initialize(): Promise<void>;
    /**
     * Reacciona a un fallo de red/proxy. Devuelve la base contra la que se puede
     * reintentar una vez, o `null` si no hubo cambio de nodo.
     */
    failover(failedBaseUrl: string): Promise<string | null>;
    /** Revisa el primario mientras se opera con el respaldo. Idempotente. */
    private watchPrimary;
    private apply;
    static ɵfac: i0.ɵɵFactoryDeclaration<BackendEndpointService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BackendEndpointService>;
}
