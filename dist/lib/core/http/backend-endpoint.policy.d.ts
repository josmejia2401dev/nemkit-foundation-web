/**
 * Política de selección de nodo (primario de casa vs respaldo de Render).
 *
 * Sin dependencias de Angular ni de `fetch`: aquí vive solo la máquina de
 * estados, de modo que el comportamiento se pueda validar de forma aislada y
 * el servicio Angular quede como un adaptador reactivo.
 */
export interface ApiEndpointConfig {
    name: string;
    /** Base de la API, incluyendo el prefijo (`.../api/v1/inventory`). */
    baseUrl: string;
    /** Endpoint de disponibilidad real; en la API es `/ready`, no `/health`. */
    readyUrl: string;
    /** Menor número = mayor prioridad (1 = primario). */
    priority: number;
}
export type EndpointStatus = 'checking' | 'online' | 'waking' | 'offline';
/**
 * `data-unavailable` = el nodo responde 503 porque su Mongo no está listo.
 * Como ambos nodos comparten Atlas, cambiar de nodo no ayuda: no se hace failover.
 */
export type ProbeClassification = 'ready' | 'unreachable' | 'data-unavailable' | 'error';
export interface ProbeResult {
    ok: boolean;
    classification: ProbeClassification;
    /** Nombre del nodo reportado por `/ready`, si la API lo expone. */
    nodeName: string | null;
}
export type EndpointProbe = (endpoint: ApiEndpointConfig, timeoutMs: number) => Promise<ProbeResult>;
export interface BalancerOptions {
    /** Corte corto para el primario (red/Tailscale). */
    probeTimeoutMs: number;
    /** Corte largo para el respaldo en frío (Render free duerme). */
    coldStartTimeoutMs: number;
    /** Notifica cambios de estado; el adaptador Angular los convierte en signals. */
    onChange?: (snapshot: EndpointSnapshot) => void;
}
export interface EndpointSnapshot {
    activeName: string;
    activeBaseUrl: string;
    isFallback: boolean;
    nodeName: string | null;
    status: EndpointStatus;
    failovers: number;
    lastCheckedAt: number | null;
}
/** Probes sanos consecutivos del primario antes de volver desde el respaldo. */
export declare const PROBES_TO_RETURN = 2;
/**
 * Decide si un request se puede reintentar contra el otro nodo. Las escrituras
 * nunca se reintentan (un POST duplicado es peor que un error visible).
 */
export declare function shouldRetryOnOtherNode(method: string, status: number, body: unknown): boolean;
export declare class EndpointBalancer {
    #private;
    constructor(endpoints: ApiEndpointConfig[], probe: EndpointProbe, options: BalancerOptions);
    get endpoints(): ApiEndpointConfig[];
    get current(): ApiEndpointConfig;
    get status(): EndpointStatus;
    /** Base de la API contra la que se construyen las peticiones nuevas. */
    get apiUrl(): string;
    /**
     * Devuelve la base conocida que encabeza la URL de una petición, para poder
     * reescribirla al nodo alterno sin tocar peticiones ajenas a la API.
     */
    resolveBase(url: string): string | null;
    snapshot(): EndpointSnapshot;
    /**
     * Arranque: prueba el primario con corte corto. Si no responde, empieza a
     * operar contra el respaldo y lo despierta en segundo plano para no bloquear
     * el bootstrap de la aplicación durante el cold start.
     */
    initialize(): Promise<void>;
    /**
     * Una petición falló por red/proxy. Devuelve `true` si el nodo activo cambió.
     * Con el respaldo activo se prueba el primario de inmediato: un fallo real de
     * request es evidencia más fuerte que el anti-flapping del recheck periódico.
     */
    handleFailure(): Promise<boolean>;
    /**
     * Recheck periódico mientras se opera con el respaldo. Vuelve al primario
     * solo tras `PROBES_TO_RETURN` probes sanos consecutivos (anti-flapping).
     */
    recheckPrimary(): Promise<boolean>;
}
