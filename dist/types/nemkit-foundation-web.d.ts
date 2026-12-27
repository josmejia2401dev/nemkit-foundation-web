import * as _angular_core from '@angular/core';
import { InjectionToken, EnvironmentProviders, OnDestroy, AfterViewInit, ElementRef, OnInit, OnChanges, EventEmitter, SimpleChanges } from '@angular/core';
import * as _primeuix_themes_types from '@primeuix/themes/types';
import { CanActivateFn, Routes } from '@angular/router';
import { HttpContextToken, HttpContext, HttpInterceptorFn } from '@angular/common/http';
import * as rxjs from 'rxjs';
import { Observable } from 'rxjs';
import { Translation } from 'primeng/api';
import * as _nemkit_foundation_web from '@nemkit/foundation-web';
import * as _angular_forms from '@angular/forms';
import { NgForm } from '@angular/forms';

/**
 * Política de selección de nodo (primario de casa vs respaldo de Render).
 *
 * Sin dependencias de Angular ni de `fetch`: aquí vive solo la máquina de
 * estados, de modo que el comportamiento se pueda validar de forma aislada y
 * el servicio Angular quede como un adaptador reactivo.
 */
interface ApiEndpointConfig {
    name: string;
    /** Base de la API, incluyendo el prefijo (`.../api/v1/inventory`). */
    baseUrl: string;
    /** Endpoint de disponibilidad real; en la API es `/ready`, no `/health`. */
    readyUrl: string;
    /** Menor número = mayor prioridad (1 = primario). */
    priority: number;
}
type EndpointStatus = 'checking' | 'online' | 'waking' | 'offline';
/**
 * `data-unavailable` = el nodo responde 503 porque su Mongo no está listo.
 * Como ambos nodos comparten Atlas, cambiar de nodo no ayuda: no se hace failover.
 */
type ProbeClassification = 'ready' | 'unreachable' | 'data-unavailable' | 'error';
interface ProbeResult {
    ok: boolean;
    classification: ProbeClassification;
    /** Nombre del nodo reportado por `/ready`, si la API lo expone. */
    nodeName: string | null;
}
type EndpointProbe = (endpoint: ApiEndpointConfig, timeoutMs: number) => Promise<ProbeResult>;
interface BalancerOptions {
    /** Corte corto para el primario (red/Tailscale). */
    probeTimeoutMs: number;
    /** Corte largo para el respaldo en frío (Render free duerme). */
    coldStartTimeoutMs: number;
    /** Notifica cambios de estado; el adaptador Angular los convierte en signals. */
    onChange?: (snapshot: EndpointSnapshot) => void;
}
interface EndpointSnapshot {
    activeName: string;
    activeBaseUrl: string;
    isFallback: boolean;
    nodeName: string | null;
    status: EndpointStatus;
    failovers: number;
    lastCheckedAt: number | null;
}
/** Probes sanos consecutivos del primario antes de volver desde el respaldo. */
declare const PROBES_TO_RETURN = 2;
/**
 * Decide si un request se puede reintentar contra el otro nodo. Las escrituras
 * nunca se reintentan (un POST duplicado es peor que un error visible).
 */
declare function shouldRetryOnOtherNode(method: string, status: number, body: unknown): boolean;
declare class EndpointBalancer {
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

type FoundationProductId = "inventory" | "restaurant" | "notify";
interface FoundationAuthPageCopy {
    kicker: string;
    titleLead: string;
    titleAccent: string;
    description: string;
    highlightLabel: string;
    highlightValue: string;
    footer: string;
    lead: string;
    cta: string;
    legal: string;
}
interface FoundationRegisterCopy extends FoundationAuthPageCopy {
    companyLabel: string;
    companyPlaceholder: string;
}
interface FoundationProductPreset {
    id: FoundationProductId;
    name: string;
    /** Etiqueta corta del producto: INVENTARIO, RESTAURANTE, NOTIFICACIONES. */
    brandLabel: string;
    /** Icono público usado por las pantallas de autenticación y el shell. */
    brandMark: string;
    accent: "green" | "amber" | "blue";
    businessType?: "retail" | "restaurant";
    /** Etiquetas del tipo de negocio específicas del producto (ej. Gym: retail → Gimnasio). */
    businessTypeLabels?: Record<string, string>;
    supportsEmailVerification: boolean;
    supportsEmployeeLogin: boolean;
    roleHome: Record<string, string>;
    rolePriority: string[];
    roleLabels: Record<string, string>;
    copy: {
        login: FoundationAuthPageCopy;
        register: FoundationRegisterCopy;
    };
}
interface FoundationRuntimeConfig {
    endpoints: ApiEndpointConfig[];
    probeTimeoutMs: number;
    coldStartTimeoutMs: number;
    primaryRecheckMs: number;
    tokenRefreshThresholdMs: number;
}
/**
 * Seguridad compartida de autenticación (registro e inicio de sesión).
 *
 * `turnstileSiteKey` es la clave pública de Cloudflare Turnstile. Si está
 * vacía, el widget no se renderiza y el backend decide si exige el captcha.
 */
interface FoundationSecurityConfig {
    turnstileSiteKey?: string;
    turnstileAction?: string;
}
interface FoundationConfig {
    product: FoundationProductPreset;
    runtime: FoundationRuntimeConfig;
    security: FoundationSecurityConfig;
}
type FoundationProductInput = {
    id: FoundationProductId;
} & Partial<Omit<FoundationProductPreset, "id" | "copy">> & {
    copy?: {
        login?: Partial<FoundationAuthPageCopy>;
        register?: Partial<FoundationRegisterCopy>;
    };
};
interface FoundationWebOptions {
    product: FoundationProductInput;
    runtime: FoundationRuntimeConfig;
    security?: FoundationSecurityConfig;
}
declare const FOUNDATION_CONFIG: InjectionToken<FoundationConfig>;
declare const FOUNDATION_PRODUCT_PRESETS: Record<FoundationProductId, FoundationProductPreset>;
/** Configura el foundation compartido de un producto. */
declare function provideFoundationWeb(options: FoundationWebOptions): EnvironmentProviders;

/** Paletas PrimeNG por acento de producto. */
declare const NEMKIT_PRIMARY_PALETTES: {
    readonly green: {
        readonly 50: "#EAF4EF";
        readonly 100: "#D2E8DE";
        readonly 200: "#A6D2C0";
        readonly 300: "#7BBCA2";
        readonly 400: "#4F9E7F";
        readonly 500: "#276650";
        readonly 600: "#1F5644";
        readonly 700: "#184538";
        readonly 800: "#12352B";
        readonly 900: "#0C261F";
        readonly 950: "#061812";
    };
    readonly amber: {
        readonly 50: "#FBF1E7";
        readonly 100: "#F5DFC9";
        readonly 200: "#EBC09A";
        readonly 300: "#E0A458";
        readonly 400: "#D18C43";
        readonly 500: "#B5653A";
        readonly 600: "#9C5232";
        readonly 700: "#7F412A";
        readonly 800: "#643322";
        readonly 900: "#4B271B";
        readonly 950: "#2D170F";
    };
    readonly blue: {
        readonly 50: "#EAF1FE";
        readonly 100: "#D3E1FC";
        readonly 200: "#AAC6F9";
        readonly 300: "#7FA8FF";
        readonly 400: "#5B8FF0";
        readonly 500: "#2E6FDB";
        readonly 600: "#255BB8";
        readonly 700: "#1D4793";
        readonly 800: "#163574";
        readonly 900: "#102657";
        readonly 950: "#091838";
    };
};
type NemkitAccent = keyof typeof NEMKIT_PRIMARY_PALETTES;
/** Preset PrimeNG con la base oscura transversal y el acento del producto. */
declare function createNemkitPreset(accent?: NemkitAccent): _primeuix_themes_types.Preset;
/** HttpClient con loading, auth, errores y failover del foundation. */
declare function provideFoundationHttp(): EnvironmentProviders;
/** PrimeNG con el tema oscuro Nemkit y el acento del producto. */
declare function provideNemkitPrimeNG(accent?: NemkitAccent): EnvironmentProviders;
/** Locale es-CO para los pipes de Angular. */
declare function provideFoundationLocale(): {
    provide: _angular_core.InjectionToken<string>;
    useValue: string;
};

/**
 * Política de contraseñas compartida con el backend (`nemkit`).
 *
 * Reglas: mínimo 10 caracteres, al menos una letra y un número, sin derivarse
 * del correo o del nombre del usuario y fuera de una lista corta de comunes.
 */
declare const PASSWORD_MIN_LENGTH = 10;
declare const PASSWORD_MAX_LENGTH = 128;
type PasswordStrengthScore = 0 | 1 | 2 | 3;
type PasswordStrengthLabel = "Débil" | "Media" | "Fuerte" | "";
interface PasswordStrength {
    score: PasswordStrengthScore;
    label: PasswordStrengthLabel;
}
interface PasswordContext {
    email?: string | null;
    fullName?: string | null;
}
/** Devuelve el primer problema de la contraseña o `null` si es válida. */
declare function validatePassword(password: string, context?: PasswordContext): string | null;
/** Medidor visual simple: longitud y variedad de caracteres. */
declare function passwordStrength(password: string): PasswordStrength;

/** Rol efectivo (el de mayor prioridad que tenga el usuario). */
declare function primaryRole(roles: string[] | undefined | null, rolePriority: string[]): string | null;
/** Ruta home del usuario según su rol principal. `/login` si no hay rol. */
declare function homeForRoles(roles: string[] | undefined | null, product: FoundationProductPreset): string;
/** Acceso configurado del producto a la resolución de roles. */
declare class RoleHomeService {
    private readonly config;
    primaryRole(roles: string[] | undefined | null): string | null;
    homeForRoles(roles: string[] | undefined | null): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<RoleHomeService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<RoleHomeService>;
}

/**
 * Guard de acceso por rol. Protege un bloque de rutas de un rol concreto.
 * - Si no hay sesión → /login.
 * - Si el usuario no tiene ninguno de los roles permitidos → se le redirige a
 *   SU propio home (no a login), evitando el acceso cruzado por URL.
 *
 * ADMIN puede acceder a los bloques operativos de la empresa. SUPERADMIN tiene
 * su propio espacio de plataforma y no entra al empresa operativa.
 *
 * @param allowed roles de usuario (MAYÚSCULAS) autorizados para el bloque.
 */
declare function roleGuard(allowed: string[]): CanActivateFn;

/**
 * Redirige la ruta raíz al espacio del rol del usuario autenticado.
 * Sin sesión → /login.
 */
declare const rootRedirectGuard: CanActivateFn;

declare const SKIP_AUTH: HttpContextToken<boolean>;
declare const SKIP_LOADING: HttpContextToken<boolean>;
declare const SKIP_ERROR_TOAST: HttpContextToken<boolean>;
/** Evita reintentos en bucle: el reintento por failover ocurre una sola vez. */
declare const FAILOVER_ATTEMPTED: HttpContextToken<boolean>;
/** Silencia el toast global en pantallas que muestran el error inline. */
declare const SILENT_AUTH_CONTEXT: HttpContext;

declare const authInterceptor: HttpInterceptorFn;

/**
 * Interceptor que muestra toast automáticamente en errores HTTP.
 * No intercepta 401 (eso lo maneja auth.interceptor).
 */
declare const errorInterceptor: HttpInterceptorFn;

/**
 * Reintenta una sola vez las lecturas contra el otro nodo cuando el activo
 * falla por red o proxy. Nunca reintenta escrituras: el usuario decide si
 * repite la acción, así no se duplican ventas, compras ni pagos.
 */
declare const failoverInterceptor: HttpInterceptorFn;

declare const loadingInterceptor: HttpInterceptorFn;

interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    metadata?: any;
}
interface PaginationMeta {
    page: number;
    limit: number;
    total?: number;
    totalPages?: number;
}
interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: PaginationMeta;
    metadata?: {
        pagination?: PaginationMeta;
    };
}
interface ApiRequestOptions {
    headers?: Record<string, string>;
}
declare class ApiService {
    private http;
    private endpoint;
    /** Getter: cada request se construye contra el nodo activo del balanceador. */
    private get base();
    get<T>(path: string, params?: Record<string, unknown>, context?: HttpContext): Observable<ApiResponse<T>>;
    list<T>(path: string, params?: Record<string, unknown>): Observable<PaginatedResponse<T>>;
    post<T>(path: string, body: unknown, context?: HttpContext, options?: ApiRequestOptions): Observable<ApiResponse<T>>;
    put<T>(path: string, body: unknown, context?: HttpContext, options?: ApiRequestOptions): Observable<ApiResponse<T>>;
    patch<T>(path: string, body: unknown, context?: HttpContext, options?: ApiRequestOptions): Observable<ApiResponse<T>>;
    delete<T>(path: string, context?: HttpContext, options?: ApiRequestOptions): Observable<ApiResponse<T>>;
    private toParams;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ApiService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<ApiService>;
}

/**
 * Adaptador Angular del balanceador: expone el nodo activo como signals y
 * entrega `apiUrl` como getter para que cada request se construya contra el
 * nodo vigente en ese instante. Un cambio de nodo nunca afecta al request que
 * ya está en vuelo.
 */
declare class BackendEndpointService {
    private readonly destroyRef;
    private readonly config;
    readonly status: _angular_core.WritableSignal<EndpointStatus>;
    readonly activeName: _angular_core.WritableSignal<string>;
    readonly isFallback: _angular_core.WritableSignal<boolean>;
    readonly nodeName: _angular_core.WritableSignal<string | null>;
    readonly failovers: _angular_core.WritableSignal<number>;
    readonly lastCheckedAt: _angular_core.WritableSignal<number | null>;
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
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BackendEndpointService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BackendEndpointService>;
}

type PaymentStatus = "pending" | "paid" | "failed" | "cancelled";
interface PaymentRecord {
    id: number;
    _id?: number;
    userId: number;
    userSnapshot?: {
        fullName?: string;
        email?: string;
        companyName?: string;
    };
    planCode: string;
    planName?: string;
    period?: string;
    amount: number;
    currency: string;
    status: PaymentStatus;
    method?: string;
    reference?: string;
    notes?: string;
    paidAt?: string | null;
    createdAt?: string;
    updatedAt?: string;
}
interface PaymentInstructions {
    provider: string;
    providerLabel: string;
    phone: string;
    reference: string;
    configured: boolean;
    instructions: string;
}
interface PaymentQuery {
    page?: number;
    limit?: number;
    status?: string;
    planCode?: string;
    search?: string;
}
/** Facturación: instrucciones de pago del titular y consulta de pagos. */
declare class BillingService {
    private readonly api;
    instructions(): Observable<PaymentInstructions>;
    listMine(query?: PaymentQuery): Observable<PaginatedResponse<PaymentRecord>>;
    listAll(query?: PaymentQuery): Observable<PaginatedResponse<PaymentRecord>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BillingService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BillingService>;
}

interface ConfirmOptions {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    severity?: 'danger' | 'warn' | 'info';
}
declare class ConfirmService {
    visible: _angular_core.WritableSignal<boolean>;
    options: _angular_core.WritableSignal<ConfirmOptions>;
    private resolveFn;
    /**
     * Muestra un dialog de confirmación y retorna una Promise<boolean>.
     *
     * Uso:
     *   const confirmed = await this.confirm.ask({ title: 'Delete?', message: 'This cannot be undone.' });
     *   if (confirmed) { ... }
     */
    ask(options: ConfirmOptions): Promise<boolean>;
    accept(): void;
    reject(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ConfirmService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<ConfirmService>;
}

type LimitKey = string;
type LimitPeriod = "total" | "month";
interface LimitStatus {
    max: number;
    used: number;
    remaining: number;
    period: LimitPeriod;
}
interface PlanInfo {
    code: string;
    name: string;
    price: number;
    currency: string;
    description?: string;
    available?: boolean;
}
interface PlanCatalogEntry extends PlanInfo {
    limits: Record<string, {
        max: number;
        period: LimitPeriod;
    }>;
    caps?: Record<string, number>;
    features?: Record<string, number | boolean | string>;
}
interface LimitUsage {
    plan: PlanInfo;
    period: string;
    limits: Record<string, LimitStatus>;
    caps?: Record<string, number>;
    features?: Record<string, number | boolean | string>;
}
declare class LimitsService {
    private api;
    readonly usage: _angular_core.WritableSignal<LimitUsage | null>;
    readonly plans: _angular_core.WritableSignal<PlanCatalogEntry[]>;
    /**
     * Consulta los límites del tenant. Sin `force` reutiliza la caché en memoria;
     * tras crear un registro conviene refrescar con `load(true)`.
     */
    load(force?: boolean): Observable<LimitUsage>;
    /** Catálogo de planes disponibles; precio y límites vienen del backend. */
    loadPlans(force?: boolean): Observable<PlanCatalogEntry[]>;
    status(key: LimitKey): LimitStatus | null;
    canCreate(key: LimitKey): boolean;
    /** Limpia la caché al cerrar sesión para no filtrar datos entre cuentas. */
    clear(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LimitsService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<LimitsService>;
}

declare class LoadingService {
    private count;
    loading: _angular_core.WritableSignal<boolean>;
    start(): void;
    stop(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LoadingService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<LoadingService>;
}

interface Notification {
    id: number;
    severity: 'success' | 'info' | 'warn' | 'error';
    summary: string;
    detail?: string;
    life?: number;
}
declare class NotificationService {
    notifications: _angular_core.WritableSignal<Notification[]>;
    success(summary: string, detail?: string): void;
    info(summary: string, detail?: string): void;
    warn(summary: string, detail?: string): void;
    error(summary: string, detail?: string): void;
    remove(id: number): void;
    private add;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<NotificationService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<NotificationService>;
}

/**
 * Restaura el access token en memoria al recargar la aplicación usando la
 * cookie HttpOnly `nk_refresh` (y su CSRF `nk_csrf`). No persiste tokens.
 */
declare class SessionRestoreService {
    private readonly http;
    private readonly endpoint;
    private readonly store;
    restore(): Promise<void>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SessionRestoreService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<SessionRestoreService>;
}

interface CompanyInfo {
    id: number;
    name: string;
    businessType?: "retail" | "restaurant";
    logoUrl?: string;
    whatsapp?: string;
    phone?: string;
    documentType?: string;
    documentNumber?: string;
    nitVerificationDigit?: string;
    fiscalAddress?: string;
    fiscalCity?: string;
    fiscalDepartment?: string;
    taxRegime?: string;
    invoiceResolutionNumber?: string;
    invoiceResolutionDate?: string;
    invoicePrefix?: string;
    invoiceRangeFrom?: string;
    invoiceRangeTo?: string;
    invoiceResolutionValidFrom?: string;
    invoiceResolutionValidUntil?: string;
}
/** Tipo de sesión: empresa (dueño) o empleado. Define el endpoint de refresh. */
type SessionType = "company" | "employee";
declare class AuthStore {
    private userSignal;
    private companySignal;
    private tokenSignal;
    private sessionTypeSignal;
    private storedSessionSignal;
    private csrfSignal;
    user: _angular_core.Signal<any>;
    company: _angular_core.Signal<CompanyInfo | null>;
    accessToken: _angular_core.Signal<string | null>;
    sessionType: _angular_core.Signal<SessionType>;
    isLoggedIn: _angular_core.Signal<boolean>;
    /** Indica si hay usuario y tipo de sesión guardados para restaurar al recargar. */
    hasStoredSession: _angular_core.Signal<boolean>;
    setSession(user: any, access: string, company?: CompanyInfo | null, sessionType?: SessionType, csrfToken?: string | null): void;
    updateTokens(access: string): void;
    /** Fija o limpia el access token en memoria (bootstrap de sesión). */
    setAccessToken(access: string | null): void;
    /** Persiste el token CSRF emitido en el body del login/refresh. */
    setCsrfToken(token: string | null | undefined): void;
    /**
     * Token CSRF para el header `X-CSRF-Token`. Prefiere el valor recibido en el
     * body (funciona cross-origin); si no existe, cae a la cookie legible.
     */
    csrfToken(): string;
    updateUser(user: any): void;
    updateCompany(company: CompanyInfo): void;
    clear(): void;
    /** Ruta de login a la que volver según el tipo de sesión. */
    loginPath(): string;
    isTokenExpiringSoon(thresholdMs: number): boolean;
    private readSessionType;
    private readStorage;
    private load;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<AuthStore, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<AuthStore>;
}

/**
 * Textos de PrimeNG en español (es-CO).
 *
 * Sin esto, diálogos de confirmación, paginadores y filtros muestran etiquetas
 * en inglés dentro de una interfaz en español.
 */
declare const primengSpanish: Translation;

declare const BARCODE_CAMERA_FORMATS: string[];
type CameraStop = () => void;
/**
 * Envoltura de la cámara y del detector nativo. No conoce productos: entrega
 * códigos a quien la abra y libera los tracks al detenerse.
 */
declare class BarcodeCameraService {
    /** Requiere contexto seguro (HTTPS/localhost) y un detector disponible. */
    readonly supported: _angular_core.WritableSignal<boolean>;
    /**
     * Abre la cámara, reproduce en `video` y llama `onCode` por cada lectura.
     * Devuelve una función idempotente para cerrar cámara y detector.
     */
    start(video: HTMLVideoElement, onCode: (code: string) => void): Promise<CameraStop>;
    private detectSupport;
    private detectorConstructor;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeCameraService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BarcodeCameraService>;
}

type BarcodeTerminator = "enter" | "tab" | "any";
interface BarcodeConfig {
    /** Captura global de la pistola HID. */
    enabled: boolean;
    /** Longitud mínima del código para considerarlo un escaneo. */
    minLength: number;
    /** Tiempo máximo entre teclas consecutivas. */
    maxKeyGapMs: number;
    /** Tiempo promedio máximo de la secuencia completa. */
    maxAverageGapMs: number;
    /** Tecla que cierra el escaneo. */
    terminator: BarcodeTerminator;
    /** Prefijo que la pistola agrega al código (se elimina). */
    prefix: string;
    /** Sufijo que la pistola agrega al código (se elimina). */
    suffix: string;
    /** Emitir un tono corto al detectar un escaneo. */
    beep: boolean;
    /** Vibrar en dispositivos compatibles al detectar un escaneo. */
    vibrate: boolean;
}
interface BarcodeSensitivity {
    value: "high" | "medium" | "low";
    label: string;
    minLength: number;
    maxKeyGapMs: number;
    maxAverageGapMs: number;
}
declare const BARCODE_SENSITIVITIES: BarcodeSensitivity[];
/** Ajustes de captura HID persistidos por dispositivo. */
declare class BarcodeConfigService {
    private readonly state;
    private readonly custom;
    readonly config: _angular_core.Signal<BarcodeConfig>;
    readonly customized: _angular_core.Signal<boolean>;
    update(patch: Partial<BarcodeConfig>): void;
    applySensitivity(value: BarcodeSensitivity["value"]): void;
    /** Sensibilidad que coincide con los umbrales actuales (o "medium"). */
    sensitivity(): BarcodeSensitivity["value"];
    reset(): void;
    private sanitize;
    private clamp;
    private readConfig;
    private readCustomized;
    private persist;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeConfigService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BarcodeConfigService>;
}

/** Origen de un código escaneado. */
type BarcodeScanSource = "hid" | "camera";
interface BarcodeScan {
    /** Código normalizado (sin prefijo/sufijo configurados). */
    code: string;
    source: BarcodeScanSource;
    /** Marca de tiempo del escaneo. */
    at: number;
}
/**
 * Un handler puede devolver `false` para indicar que no consumió el escaneo y
 * permitir que lo reciba el siguiente handler registrado.
 */
type BarcodeScanHandler = (scan: BarcodeScan) => boolean | void;

/**
 * Enruta los escaneos al último handler registrado (el contexto activo).
 * El servicio no conoce productos, ventas ni ninguna otra pantalla: solo
 * entrega códigos a quien esté escuchando.
 */
declare class BarcodeDispatcherService {
    private readonly handlers;
    private readonly stack;
    private nextId;
    /** Registra un handler y devuelve la función para desregistrarlo. */
    register(handler: BarcodeScanHandler): () => void;
    unregister(id: number): void;
    /** `true` si algún handler consumió el escaneo. */
    dispatch(scan: BarcodeScan): boolean;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeDispatcherService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BarcodeDispatcherService>;
}

type BarcodeScannerState = "active" | "configured" | "idle" | "off";
/**
 * Escucha la pistola USB/Bluetooth en modo HID keyboard. Los caracteres llegan
 * como teclado; se detectan por velocidad y terminador para no confundirlos con
 * la escritura humana. Emite códigos y deja que el dispatcher decida qué hacer.
 */
declare class BarcodeScannerService implements OnDestroy {
    private readonly document;
    private readonly configService;
    private readonly dispatcher;
    private readonly scansSubject;
    readonly scans$: rxjs.Observable<BarcodeScan>;
    /** Actividad reciente (para el icono verde del header). */
    readonly recent: _angular_core.WritableSignal<boolean>;
    readonly state: _angular_core.Signal<BarcodeScannerState>;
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
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeScannerService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BarcodeScannerService>;
}

/**
 * Estado de UI compartido entre el icono del topbar y las ventanas de escaneo.
 * Vive fuera del layout para que la cámara y el diálogo se pinten por encima de
 * cualquier contexto de apilado (topbar, barra móvil, diálogos de página).
 */
declare class BarcodeToolsService {
    readonly configOpen: _angular_core.WritableSignal<boolean>;
    /** Cada incremento pide abrir la cámara del overlay. */
    readonly cameraToken: _angular_core.WritableSignal<number>;
    openConfig(): void;
    setConfigOpen(open: boolean): void;
    requestCamera(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeToolsService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<BarcodeToolsService>;
}

interface FoundationAuthRouteOptions {
    supportsEmailVerification?: boolean;
    supportsEmployeeLogin?: boolean;
}
/** Rutas de autenticación compartidas, filtradas por capacidades del producto. */
declare function createFoundationAuthRoutes(options?: FoundationAuthRouteOptions): Routes;
/** Compatibilidad: todas las rutas disponibles. */
declare const foundationAuthRoutes: Routes;

declare const authGuard: CanActivateFn;

interface TurnstileApi {
    render(element: HTMLElement, options: Record<string, unknown>): string;
    execute(widgetId?: string): Promise<string> | void;
    reset(widgetId?: string): void;
    remove(widgetId?: string): void;
}
declare global {
    interface Window {
        turnstile?: TurnstileApi;
    }
}
/**
 * Widget compartido de Cloudflare Turnstile.
 *
 * `tokenChange` emite el token cuando el reto se resuelve y una cadena vacía
 * cuando expira o se reinicia. El consumidor decide cómo enviarlo al backend.
 *
 * Con `execution="execute"` el widget no resuelve el reto al montarse: espera a
 * que el consumidor llame a `execute()`. Así entrar a una página no consume
 * verificaciones ni muestra desafíos; solo se ejecuta cuando hay intención real
 * (por ejemplo, al enviar el registro).
 */
declare class TurnstileWidgetComponent implements AfterViewInit, OnDestroy {
    readonly siteKey: _angular_core.InputSignal<string>;
    readonly action: _angular_core.InputSignal<string>;
    readonly theme: _angular_core.InputSignal<"auto" | "dark" | "light">;
    readonly language: _angular_core.InputSignal<string>;
    /** `execute` difiere el reto hasta que el consumidor llame a `execute()`. */
    readonly execution: _angular_core.InputSignal<"render" | "execute">;
    readonly tokenChange: _angular_core.OutputEmitterRef<string>;
    readonly failed: _angular_core.OutputEmitterRef<string>;
    host?: ElementRef<HTMLDivElement>;
    readonly errorCode: _angular_core.WritableSignal<string>;
    private widgetId;
    private token;
    private ready;
    private resolveReady;
    private rejectReady;
    private pendingExecute;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    /** Reinicia el reto para que el usuario pueda resolverlo de nuevo. */
    reset(): void;
    /**
     * Resuelve el reto y devuelve el token. Solo se usa con
     * `execution="execute"`; es idempotente si ya hay un token vigente. Si el
     * widget aún se está montando (script de Cloudflare en vuelo), espera su
     * montaje antes de rendirse para no perder el envío del formulario.
     */
    execute(): Promise<string>;
    /** Cierra la ejecución pendiente (token, reinicio o error). */
    private settleExecute;
    /** Reintenta el montaje tras un fallo de red o del propio widget. */
    retry(): void;
    /** Promesa que se resuelve cuando el widget queda listo para ejecutarse. */
    private createReady;
    /**
     * Monta el widget. `#host` vive dentro de `@if (siteKey)`, así que puede
     * tardar un frame en existir: se reintenta antes de declarar el fallo.
     */
    private mount;
    private render;
    /** Deja el widget en estado de error visible en vez de fallar en silencio. */
    private fail;
    private removeWidget;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<TurnstileWidgetComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<TurnstileWidgetComponent, "app-turnstile", never, { "siteKey": { "alias": "siteKey"; "required": false; "isSignal": true; }; "action": { "alias": "action"; "required": false; "isSignal": true; }; "theme": { "alias": "theme"; "required": false; "isSignal": true; }; "language": { "alias": "language"; "required": false; "isSignal": true; }; "execution": { "alias": "execution"; "required": false; "isSignal": true; }; }, { "tokenChange": "tokenChange"; "failed": "failed"; }, never, never, true, never>;
}

declare class LoginComponent {
    private api;
    private readonly silent;
    private store;
    private router;
    private roleHome;
    private readonly config;
    readonly product: _nemkit_foundation_web.FoundationProductPreset;
    readonly security: _nemkit_foundation_web.FoundationSecurityConfig;
    turnstile?: TurnstileWidgetComponent;
    email: string;
    password: string;
    turnstileToken: _angular_core.WritableSignal<string>;
    error: _angular_core.WritableSignal<string | null>;
    loading: _angular_core.WritableSignal<boolean>;
    get captchaRequired(): boolean;
    onSubmit(form: NgForm, _event?: Event): Promise<void>;
    /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
    private resolveTurnstileToken;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LoginComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<LoginComponent, "app-login", never, {}, {}, never, never, true, never>;
}

/** Tipos del módulo legal transversal (contenido estático + consentimiento). */
type LegalDocumentType = "terms" | "privacy";
interface LegalSection {
    id: string;
    title: string;
    paragraphs?: string[];
    bullets?: string[];
    /** Párrafos que van después de las viñetas (p. ej. cierre de la sección). */
    paragraphsAfter?: string[];
}
interface LegalDocumentSummary {
    slug: string;
    type: LegalDocumentType;
    title: string;
    /** Fecha de publicación del documento (`YYYY-MM-DD`). */
    version: string;
    updatedAt: string;
    summary: string;
}
interface LegalDocument extends LegalDocumentSummary {
    notice?: string;
    sections: LegalSection[];
}
interface LegalVersions {
    termsVersion: string;
    privacyVersion: string;
    termsSlug: string;
    privacySlug: string;
    updatedAt: string;
}
interface LegalDocumentsResponse {
    documents: LegalDocumentSummary[];
    current: LegalVersions;
}
interface LegalConsentEntry {
    accepted: boolean;
    acceptedAt: string | null;
}
interface LegalConsent {
    userId: number;
    consents: {
        termsAndConditions: LegalConsentEntry;
        personalDataProcessing: LegalConsentEntry;
    };
    termsVersion: string | null;
    privacyVersion: string | null;
    marketingConsent: boolean;
    marketingConsentUpdatedAt: string | null;
    current: LegalVersions;
    needsAcceptance: boolean;
}

/** Formatea una fecha ISO (`YYYY-MM-DD` o completa) sin desfase de zona horaria. */
declare function formatLegalDate(value: string | null | undefined): string;
/**
 * Contrato del módulo legal transversal.
 *
 * El texto de Términos y Condiciones y de la Política de Tratamiento de Datos
 * viaja empaquetado con el frontend (`legal.content.ts`): las páginas públicas
 * y el registro no consultan al backend para mostrarlo.
 *
 * El consentimiento sí es estado del usuario y se consulta/actualiza por API
 * cuando hay sesión.
 */
declare class LegalService {
    private api;
    /** Índice local de documentos vigentes + versiones que exige el registro. */
    documents(): Observable<ApiResponse<LegalDocumentsResponse>>;
    /** Documento completo local (`terminos`, `privacidad`). */
    document(slug: string): Observable<ApiResponse<LegalDocument>>;
    /** Consentimiento del usuario autenticado. */
    consent(): Observable<ApiResponse<LegalConsent>>;
    /** Autorización opcional de comunicaciones comerciales. */
    updateMarketingConsent(marketingConsent: boolean): Observable<ApiResponse<LegalConsent>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LegalService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<LegalService>;
}

declare class RegisterComponent implements OnInit {
    private api;
    private readonly silent;
    private router;
    private store;
    private roleHome;
    private readonly config;
    private readonly legal;
    readonly product: _nemkit_foundation_web.FoundationProductPreset;
    readonly security: _nemkit_foundation_web.FoundationSecurityConfig;
    turnstile?: TurnstileWidgetComponent;
    fullName: string;
    companyName: string;
    email: string;
    phone: string;
    password: string;
    turnstileToken: _angular_core.WritableSignal<string>;
    error: _angular_core.WritableSignal<string | null>;
    loading: _angular_core.WritableSignal<boolean>;
    readonly passwordMinLength = 10;
    /** Versiones publicadas que el usuario está aceptando. */
    readonly legalVersions: _angular_core.WritableSignal<LegalVersions | null>;
    acceptedTerms: boolean;
    marketingConsent: boolean;
    ngOnInit(): void;
    /**
     * Las versiones salen del contenido legal empaquetado con el frontend; no se
     * consulta al backend para mostrarlo. Se envían en el registro para que el
     * backend rechace (409) una aceptación de una versión vieja.
     */
    private loadLegalVersions;
    get captchaRequired(): boolean;
    strength(): PasswordStrength;
    hasLetterAndNumber(): boolean;
    onSubmit(form: NgForm): Promise<void>;
    /**
     * Obtiene el token de Turnstile. En modo `execute` el widget no resuelve el
     * reto al montarse: se lanza aquí, cuando el usuario ya envió el formulario.
     * Si el reto falla o se cancela se devuelve vacío y el registro se detiene.
     */
    private resolveTurnstileToken;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<RegisterComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<RegisterComponent, "app-register", never, {}, {}, never, never, true, never>;
}

declare class VerifyEmailComponent implements OnDestroy {
    private api;
    private readonly silent;
    private store;
    private router;
    private route;
    private roleHome;
    readonly product: _nemkit_foundation_web.FoundationProductPreset;
    email: string;
    code: string;
    error: _angular_core.WritableSignal<string | null>;
    notice: _angular_core.WritableSignal<string | null>;
    loading: _angular_core.WritableSignal<boolean>;
    resendLoading: _angular_core.WritableSignal<boolean>;
    cooldown: _angular_core.WritableSignal<number>;
    private timer;
    ngOnDestroy(): void;
    submit(form: NgForm, _event?: Event): void;
    resend(): void;
    private startCooldown;
    private messageFor;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<VerifyEmailComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<VerifyEmailComponent, "app-verify-email", never, {}, {}, never, never, true, never>;
}

declare class EmployeeLoginComponent {
    private api;
    private readonly silent;
    private store;
    private router;
    private roleHome;
    private readonly config;
    readonly product: _nemkit_foundation_web.FoundationProductPreset;
    readonly security: _nemkit_foundation_web.FoundationSecurityConfig;
    turnstile?: TurnstileWidgetComponent;
    email: string;
    password: string;
    turnstileToken: _angular_core.WritableSignal<string>;
    error: _angular_core.WritableSignal<string | null>;
    loading: _angular_core.WritableSignal<boolean>;
    get captchaRequired(): boolean;
    onSubmit(form: NgForm, _event?: Event): Promise<void>;
    /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
    private resolveTurnstileToken;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<EmployeeLoginComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<EmployeeLoginComponent, "app-employee-login", never, {}, {}, never, never, true, never>;
}

type FeedbackType$1 = "bug" | "suggestion" | "other";
/**
 * Formulario transversal para reportar bugs, hallazgos o sugerencias.
 * Disponible para cualquier usuario autenticado desde su espacio de trabajo.
 */
declare class FeedbackComponent {
    private api;
    private notifications;
    readonly types: Array<{
        value: FeedbackType$1;
        label: string;
        icon: string;
    }>;
    type: FeedbackType$1;
    title: string;
    description: string;
    saving: _angular_core.WritableSignal<boolean>;
    sent: _angular_core.WritableSignal<boolean>;
    submit(form: NgForm, _event?: Event): void;
    reset(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<FeedbackComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<FeedbackComponent, "app-feedback", never, {}, {}, never, never, true, never>;
}

/**
 * Ruta transversal del formulario de reporte. Se monta en el shell de cada rol
 * para que cualquier usuario pueda reportar desde su espacio de trabajo.
 */
declare const foundationFeedbackRoutes: Routes;

/**
 * Páginas legales públicas y transversales. Los slugs son estables porque los
 * enlaces del registro y de los correos apuntan a ellos.
 */
declare function createFoundationLegalRoutes(): Routes;
declare const foundationLegalRoutes: Routes;

/**
 * Página pública que renderiza un documento legal empaquetado con el frontend.
 * No consulta al backend: el contenido y su versión viajan en `legal.content.ts`
 * y deben coincidir con `LEGAL_VERSION` del backend para el registro.
 */
declare class LegalDocumentComponent {
    private route;
    private location;
    private legal;
    readonly slug: _angular_core.WritableSignal<string>;
    readonly document: _angular_core.WritableSignal<LegalDocument | null>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly error: _angular_core.WritableSignal<string | null>;
    readonly formatDate: typeof formatLegalDate;
    readonly contactEmail = "nemkit.local@gmail.com";
    constructor();
    load(): void;
    back(): void;
    print(): void;
    get counterpart(): {
        slug: string;
        label: string;
    };
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LegalDocumentComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<LegalDocumentComponent, "app-legal-document", never, {}, {}, never, never, true, never>;
}

/**
 * Tarjeta reutilizable para que el usuario consulte la versión aceptada y
 * revoque o autorice las comunicaciones comerciales (Ley 1581 de 2012, derecho
 * a revocar la autorización). No modifica la aceptación de los términos.
 */
declare class LegalConsentCardComponent implements OnInit {
    private legal;
    private notifications;
    readonly consent: _angular_core.WritableSignal<LegalConsent | null>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly saving: _angular_core.WritableSignal<boolean>;
    readonly error: _angular_core.WritableSignal<string | null>;
    marketingConsent: boolean;
    ngOnInit(): void;
    load(): void;
    save(): void;
    get dirty(): boolean;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LegalConsentCardComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<LegalConsentCardComponent, "app-legal-consent-card", never, {}, {}, never, never, true, never>;
}

interface AppNavItem {
    path: string;
    label: string;
    icon: string;
}
declare class ApplicationShellComponent implements OnInit {
    private readonly store;
    private readonly router;
    private readonly limits;
    private readonly api;
    private readonly silent;
    private readonly pushSession;
    private readonly pushInbox;
    private readonly destroyRef;
    readonly product: _nemkit_foundation_web.FoundationProductPreset;
    readonly navItems: _angular_core.InputSignal<AppNavItem[]>;
    readonly mobilePaths: _angular_core.InputSignal<string[]>;
    readonly showAlerts: _angular_core.InputSignal<boolean>;
    readonly alertCount: _angular_core.InputSignal<number>;
    readonly dashboardPath: _angular_core.InputSignal<string>;
    readonly alertsPath: _angular_core.InputSignal<string>;
    readonly profilePath: _angular_core.InputSignal<string>;
    readonly reportPath: _angular_core.InputSignal<string>;
    readonly showBarcodeTools: _angular_core.InputSignal<boolean>;
    readonly workspaceLabel: _angular_core.InputSignal<string>;
    readonly sidebarOpen: _angular_core.WritableSignal<boolean>;
    private readonly currentUrl;
    ngOnInit(): void;
    onVisibilityChange(): void;
    onOnline(): void;
    readonly user: _angular_core.Signal<any>;
    readonly company: _angular_core.Signal<_nemkit_foundation_web.CompanyInfo | null>;
    readonly today: Date;
    readonly mobileNavItems: _angular_core.Signal<AppNavItem[]>;
    readonly currentPage: _angular_core.Signal<string>;
    readonly isDashboard: _angular_core.Signal<boolean>;
    readonly currentRoleLabel: _angular_core.Signal<string>;
    readonly effectiveReportPath: _angular_core.Signal<string>;
    toggleSidebar(): void;
    closeSidebar(): void;
    closeSidebarWithEscape(): void;
    logout(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ApplicationShellComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ApplicationShellComponent, "app-application-shell", never, { "navItems": { "alias": "navItems"; "required": true; "isSignal": true; }; "mobilePaths": { "alias": "mobilePaths"; "required": false; "isSignal": true; }; "showAlerts": { "alias": "showAlerts"; "required": false; "isSignal": true; }; "alertCount": { "alias": "alertCount"; "required": false; "isSignal": true; }; "dashboardPath": { "alias": "dashboardPath"; "required": false; "isSignal": true; }; "alertsPath": { "alias": "alertsPath"; "required": false; "isSignal": true; }; "profilePath": { "alias": "profilePath"; "required": false; "isSignal": true; }; "reportPath": { "alias": "reportPath"; "required": false; "isSignal": true; }; "showBarcodeTools": { "alias": "showBarcodeTools"; "required": false; "isSignal": true; }; "workspaceLabel": { "alias": "workspaceLabel"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

/**
 * Guard EXCLUSIVO del super administrador. A diferencia de `roleGuard`, NO deja
 * pasar a un ADMIN de empresa: el espacio de plataforma es solo para SUPERADMIN.
 * - Sin sesión → /login.
 * - Con sesión pero sin rol SUPERADMIN → a su propio home.
 */
declare const superadminGuard: CanActivateFn;

declare const platformRoutes: Routes;

interface PlatformOverview {
    companies: number;
    users: number;
    employees: {
        total: number;
        active: number;
        inactive: number;
        archived: number;
        deleted: number;
        byRole: PlatformEmployeeRoleSummary[];
    };
    feedback: {
        open: number;
        total: number;
    };
}
interface PlatformEmployeeRoleSummary {
    role: string;
    total: number;
    active: number;
    inactive: number;
    archived: number;
}
interface PlatformUser {
    id: number;
    fullName: string;
    email: string;
    roles: string[];
    userId: number | null;
    companyName: string;
    businessType: "retail" | "restaurant";
    employeeId: number | null;
    accountType: "company_owner" | "employee" | "unassigned_employee" | "super_admin";
    accountLabel: string;
    isOwner: boolean;
    isEmployee: boolean;
    isUnassigned: boolean;
    isSuperAdmin: boolean;
    recordStatus: string;
    role?: string;
    status?: "active" | "inactive";
    security?: {
        lastLoginAt?: string | null;
        lockedUntil?: string | null;
        mustChangePassword?: boolean;
    };
    createdAt?: string;
    updatedAt?: string;
    employees?: PlatformUser[];
}
interface PlatformCompany {
    id: number;
    companyName: string;
    businessType: "retail" | "restaurant";
    ownerName: string;
    ownerEmail: string;
    recordStatus: string;
    createdAt?: string;
    memberCount: number;
}
interface PlatformCompanyDetail {
    id: number;
    companyName: string;
    businessType: "retail" | "restaurant";
    owner: PlatformUser;
    employees: PlatformUser[];
    memberCount: number;
}
interface PlatformEmployee {
    id: number;
    fullName: string;
    email: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    role: string;
    status: "active" | "inactive";
    recordStatus: string;
    userId: number;
    companyName: string;
    businessType: "retail" | "restaurant";
    createdAt?: string;
}
/** Cliente de los endpoints de plataforma (solo super admin). */
declare class PlatformService {
    private api;
    overview(): Observable<ApiResponse<PlatformOverview>>;
    listUsers(params?: Record<string, unknown>): Observable<PaginatedResponse<PlatformUser>>;
    getUser(id: number): Observable<ApiResponse<PlatformUser>>;
    listCompanies(params?: Record<string, unknown>): Observable<PaginatedResponse<PlatformCompany>>;
    getCompany(id: number): Observable<ApiResponse<PlatformCompanyDetail>>;
    listEmployees(params?: Record<string, unknown>): Observable<PaginatedResponse<PlatformEmployee>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PlatformService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<PlatformService>;
}

/**
 * Shell del super administrador de plataforma. Menú propio de operación de la
 * plataforma (usuarios, empresas, logs, reportes), sin las vistas de inventario.
 */
declare class SuperadminShellComponent {
    navItems: AppNavItem[];
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminShellComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminShellComponent, "app-superadmin-shell", never, {}, {}, never, never, true, never>;
}

declare class SuperadminDashboardComponent implements OnInit {
    private platform;
    data: _angular_core.WritableSignal<PlatformOverview | null>;
    loading: _angular_core.WritableSignal<boolean>;
    ngOnInit(): void;
    load(): void;
    roleLabel(role: string): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminDashboardComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminDashboardComponent, "app-superadmin-dashboard", never, {}, {}, never, never, true, never>;
}

declare class SuperadminUsersComponent implements OnInit {
    readonly pageSize = 10;
    private platform;
    users: _angular_core.WritableSignal<PlatformUser[]>;
    loading: _angular_core.WritableSignal<boolean>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    kind: string;
    ngOnInit(): void;
    reload(): void;
    load(): void;
    goToPage(next: number): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminUsersComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminUsersComponent, "app-superadmin-users", never, {}, {}, never, never, true, never>;
}

declare class SuperadminUserDetailComponent implements OnInit {
    private platform;
    readonly businessTypeLabel: (businessType: string | null | undefined) => string;
    private route;
    user: _angular_core.WritableSignal<PlatformUser | null>;
    loading: _angular_core.WritableSignal<boolean>;
    ngOnInit(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminUserDetailComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminUserDetailComponent, "app-superadmin-user-detail", never, {}, {}, never, never, true, never>;
}

declare class SuperadminEmployeesComponent implements OnInit {
    readonly pageSize = 10;
    private readonly platform;
    readonly employees: _angular_core.WritableSignal<PlatformEmployee[]>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly page: _angular_core.WritableSignal<number>;
    readonly pageCount: _angular_core.WritableSignal<number>;
    readonly total: _angular_core.WritableSignal<number>;
    search: string;
    role: string;
    status: string;
    recordStatus: string;
    readonly roleOptions: {
        value: string;
        label: string;
    }[];
    ngOnInit(): void;
    reload(): void;
    load(): void;
    goToPage(next: number): void;
    roleLabel(role: string): string;
    statusLabel(employee: PlatformEmployee): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminEmployeesComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminEmployeesComponent, "app-superadmin-employees", never, {}, {}, never, never, true, never>;
}

declare class SuperadminCompaniesComponent implements OnInit {
    readonly pageSize = 10;
    private platform;
    readonly businessTypeLabel: (businessType: string | null | undefined) => string;
    companies: _angular_core.WritableSignal<PlatformCompany[]>;
    loading: _angular_core.WritableSignal<boolean>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    ngOnInit(): void;
    reload(): void;
    load(): void;
    goToPage(next: number): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminCompaniesComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminCompaniesComponent, "app-superadmin-companies", never, {}, {}, never, never, true, never>;
}

declare class SuperadminCompanyDetailComponent implements OnInit {
    private platform;
    readonly businessTypeLabel: (businessType: string | null | undefined) => string;
    private route;
    company: _angular_core.WritableSignal<PlatformCompanyDetail | null>;
    loading: _angular_core.WritableSignal<boolean>;
    private get companyId();
    ngOnInit(): void;
    load(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminCompanyDetailComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminCompanyDetailComponent, "app-superadmin-company-detail", never, {}, {}, never, never, true, never>;
}

/** Facturación global de la plataforma: pagos registrados por el sistema externo. */
declare class SuperadminPaymentsComponent implements OnInit {
    readonly pageSize = 10;
    private readonly billing;
    readonly statusLabels: Record<PaymentStatus, string>;
    readonly statuses: PaymentStatus[];
    payments: _angular_core.WritableSignal<PaymentRecord[]>;
    loading: _angular_core.WritableSignal<boolean>;
    errorMessage: _angular_core.WritableSignal<string>;
    selected: _angular_core.WritableSignal<PaymentRecord | null>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    statusFilter: string;
    planFilter: string;
    search: string;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    open(payment: PaymentRecord): void;
    close(): void;
    statusLabel(status: PaymentStatus): string;
    methodLabel(method: string | undefined): string;
    planLabel(payment: PaymentRecord): string;
    formatMoney(value: number | undefined, currency?: string): string;
    formatDate(value: string | null | undefined): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminPaymentsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminPaymentsComponent, "app-superadmin-payments", never, {}, {}, never, never, true, never>;
}

type FeedbackType = "bug" | "suggestion" | "other";
type FeedbackStatus = "open" | "reviewed" | "resolved";
interface FeedbackItem {
    id: number;
    _id?: number;
    type: FeedbackType;
    title: string;
    description: string;
    status: FeedbackStatus;
    userSnapshot?: {
        fullName?: string;
        email?: string;
        companyName?: string;
    };
    createdAt: string;
}
/** Bandeja global de reportes de usuarios. Solo el super admin accede aquí. */
declare class FeedbackInboxComponent implements OnInit {
    readonly pageSize = 10;
    private api;
    private notifications;
    readonly typeLabels: Record<FeedbackType, string>;
    readonly statusLabels: Record<FeedbackStatus, string>;
    readonly statuses: FeedbackStatus[];
    items: _angular_core.WritableSignal<FeedbackItem[]>;
    loading: _angular_core.WritableSignal<boolean>;
    errorMessage: _angular_core.WritableSignal<string>;
    statusFilter: string;
    typeFilter: string;
    search: string;
    selected: _angular_core.WritableSignal<FeedbackItem | null>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    open(item: FeedbackItem): void;
    close(): void;
    changeStatus(item: FeedbackItem, status: FeedbackStatus): void;
    typeIcon(type: FeedbackType): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<FeedbackInboxComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<FeedbackInboxComponent, "app-feedback-inbox", never, {}, {}, never, never, true, never>;
}

type BlockedEmailKind = "email" | "domain";
type BlockedIpKind = "ip" | "cidr";
type BlockStatus = "active" | "inactive";
type RegistrationDecision = "allowed" | "rejected" | "blocked";
type ReviewStatus = "pending" | "reviewed" | "dismissed";
type AuditEventType = "registration" | "login" | "password_reset";
type ExceptionKind = "email" | "domain" | "ip" | "cidr";
interface SecuritySummary {
    today: {
        total: number;
        allowed: number;
        rejected: number;
        suspicious: number;
        registrations: number;
        logins: number;
    };
    pendingReview: number;
    topReasons: Array<{
        code: string;
        count: number;
    }>;
    recent: SecurityAudit[];
    blockedEmails: {
        active: number;
        total: number;
    };
    blockedIps: {
        active: number;
        total: number;
    };
    countries: {
        total: number;
    };
}
interface SecurityAudit {
    id: number;
    eventType: AuditEventType;
    email: string;
    emailDomain: string;
    ip: string | null;
    subnet: string | null;
    country: string | null;
    countrySource: string | null;
    userAgent: string | null;
    requestPath: string | null;
    requestId: string | null;
    captchaRequired: boolean;
    captchaSuccess: boolean;
    captchaError: string | null;
    decision: RegistrationDecision;
    reasonCode: string;
    reasonDetail: string;
    userId: number | null;
    reviewStatus: ReviewStatus;
    reviewedBy: number | null;
    reviewedAt: string | null;
    reviewNotes: string;
    signals: string[];
    blocked: boolean;
    blockedAt: string | null;
    blockedBy: number | null;
    blockNotes: string;
    blockRefs: Array<{
        kind: "email" | "domain" | "ip" | "cidr";
        blockId: number;
        value: string;
    }>;
    previousDecision: RegistrationDecision | null;
    previousReasonCode: string | null;
    createdAt: string;
}
interface AttemptStats {
    total: number;
    byReason: Array<{
        value: string | null;
        count: number;
    }>;
    byCountry: Array<{
        value: string | null;
        count: number;
    }>;
    bySignal: Array<{
        value: string | null;
        count: number;
    }>;
}
interface BulkBlockResult {
    attempts: number;
    emails: number;
    domains: number;
    ips: number;
    skipped: number;
    blocked: number;
}
interface AttemptBlockInput {
    scope: "email" | "domain" | "ip" | "subnet";
    reason?: string;
    notes?: string;
}
interface BlockedEmail {
    id: number;
    value: string;
    kind: BlockedEmailKind;
    reason: string;
    source: string;
    status: BlockStatus;
    notes: string;
    createdAt?: string;
}
interface BlockedIp {
    id: number;
    value: string;
    kind: BlockedIpKind;
    reason: string;
    source: string;
    country: string | null;
    status: BlockStatus;
    notes: string;
    createdAt?: string;
}
interface BlockedEntryInput {
    value: string;
    kind: string;
    reason?: string;
    status?: BlockStatus;
    notes?: string;
    country?: string | null;
}
interface CountryRule {
    id: number;
    code: string;
    name: string;
    status: BlockStatus;
    notes: string;
    source: string;
    createdAt?: string;
}
interface CountryCatalogItem {
    code: string;
    name: string;
    configured: boolean;
    status: BlockStatus | null;
}
interface SecurityException {
    id: number;
    kind: ExceptionKind;
    value: string;
    status: BlockStatus;
    notes: string;
    createdAt?: string;
}
interface ExceptionInput {
    kind: ExceptionKind;
    value: string;
    status?: BlockStatus;
    notes?: string;
}
interface CountryBulkResult {
    created: number;
    updated: number;
    countries: CountryRule[];
}
interface CountryInput {
    code?: string;
    codes?: string[];
    status?: BlockStatus;
    notes?: string;
}
/** Cliente del panel de seguridad de registro (solo super admin). */
declare class PlatformSecurityService {
    private api;
    private http;
    private endpoint;
    summary(): Observable<ApiResponse<SecuritySummary>>;
    listCountries(params?: Record<string, unknown>): Observable<PaginatedResponse<CountryRule>>;
    countryCatalog(): Observable<ApiResponse<CountryCatalogItem[]>>;
    createCountries(body: CountryInput): Observable<ApiResponse<CountryBulkResult>>;
    updateCountry(id: number, body: CountryInput): Observable<ApiResponse<CountryRule>>;
    bulkCountries(ids: number[], operation: "enable" | "disable"): Observable<ApiResponse<{
        matchedCount: number;
        modifiedCount: number;
    }>>;
    deleteCountry(id: number): Observable<ApiResponse<CountryRule>>;
    listExceptions(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityException>>;
    createException(body: ExceptionInput): Observable<ApiResponse<SecurityException>>;
    updateException(id: number, body: Partial<ExceptionInput>): Observable<ApiResponse<SecurityException>>;
    deleteException(id: number): Observable<ApiResponse<SecurityException>>;
    listRegistrations(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityAudit>>;
    registrationStats(params?: Record<string, unknown>): Observable<ApiResponse<AttemptStats>>;
    getRegistration(id: number): Observable<ApiResponse<SecurityAudit>>;
    reviewRegistration(id: number, body: {
        reviewStatus: ReviewStatus;
        reviewNotes?: string;
    }): Observable<ApiResponse<SecurityAudit>>;
    /** Bloquea el intento y vincula la decisión al bloqueo creado. */
    blockRegistration(id: number, body: AttemptBlockInput): Observable<ApiResponse<SecurityAudit>>;
    /** Desactiva los bloqueos originados por el intento y restaura su decisión. */
    unblockRegistration(id: number): Observable<ApiResponse<SecurityAudit>>;
    bulkBlockRegistrations(body: {
        ids: number[];
        includeSubnet?: boolean;
        blockEmail?: boolean;
        blockIp?: boolean;
        notes?: string;
    }): Observable<ApiResponse<BulkBlockResult>>;
    /** Limpieza manual: elimina los intentos seleccionados, todos o por antigüedad. */
    purgeRegistrations(body: {
        ids?: number[];
        all?: boolean;
        olderThanDays?: number;
    }): Observable<ApiResponse<{
        deleted: number;
    }>>;
    /** Descarga el CSV con los filtros activos. */
    exportRegistrations(params?: Record<string, unknown>): Observable<Blob>;
    listBlockedEmails(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedEmail>>;
    createBlockedEmail(body: BlockedEntryInput): Observable<ApiResponse<BlockedEmail>>;
    updateBlockedEmail(id: number, body: Partial<BlockedEntryInput>): Observable<ApiResponse<BlockedEmail>>;
    deleteBlockedEmail(id: number): Observable<ApiResponse<BlockedEmail>>;
    listBlockedIps(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedIp>>;
    createBlockedIp(body: BlockedEntryInput): Observable<ApiResponse<BlockedIp>>;
    updateBlockedIp(id: number, body: Partial<BlockedEntryInput>): Observable<ApiResponse<BlockedIp>>;
    deleteBlockedIp(id: number): Observable<ApiResponse<BlockedIp>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PlatformSecurityService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<PlatformSecurityService>;
}

type SecurityTab = "summary" | "audit" | "countries" | "emails" | "ips" | "exceptions";
declare class SuperadminSecurityComponent {
    readonly activeTab: _angular_core.WritableSignal<SecurityTab>;
    readonly tabs: Array<{
        id: SecurityTab;
        label: string;
        icon: string;
    }>;
    select(tab: SecurityTab): void;
    onTabKeydown(event: KeyboardEvent, index: number): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminSecurityComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminSecurityComponent, "app-superadmin-security", never, {}, {}, never, never, true, never>;
}

declare function eventLabel(eventType: string | null | undefined): string;
declare function reasonLabel(code: string, eventType?: AuditEventType | null): string;
declare function signalLabel(code: string): string;

declare class SecuritySummaryComponent implements OnInit {
    private service;
    readonly decisionLabels: Record<_nemkit_foundation_web.RegistrationDecision, string>;
    summary: _angular_core.WritableSignal<SecuritySummary | null>;
    loading: _angular_core.WritableSignal<boolean>;
    error: _angular_core.WritableSignal<string>;
    ngOnInit(): void;
    load(): void;
    reasonLabel: typeof reasonLabel;
    eventLabel: typeof eventLabel;
    share(count: number): number;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SecuritySummaryComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SecuritySummaryComponent, "app-security-summary", never, {}, {}, never, never, true, never>;
}

interface SecurityBlockRequest {
    value: string;
    kind: "email" | "domain" | "ip" | "cidr";
    reason: string;
    notes?: string;
}

declare class SecurityAuditComponent implements OnInit {
    readonly pageSize = 10;
    readonly decisionLabels: Record<_nemkit_foundation_web.RegistrationDecision, string>;
    readonly reviewLabels: Record<ReviewStatus, string>;
    readonly reasonOptions: {
        value: string;
        label: string;
    }[];
    readonly eventOptions: {
        value: string;
        label: string;
    }[];
    private service;
    private notifications;
    items: _angular_core.WritableSignal<SecurityAudit[]>;
    loading: _angular_core.WritableSignal<boolean>;
    error: _angular_core.WritableSignal<string>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    stats: _angular_core.WritableSignal<AttemptStats | null>;
    search: string;
    eventType: string;
    decision: string;
    reasonCode: string;
    country: string;
    reviewStatus: string;
    onlySuspicious: boolean;
    from: string;
    to: string;
    selectedIds: _angular_core.WritableSignal<number[]>;
    readonly selectedCount: _angular_core.Signal<number>;
    selected: _angular_core.WritableSignal<SecurityAudit | null>;
    blockTarget: _angular_core.WritableSignal<SecurityAudit | null>;
    blockError: _angular_core.WritableSignal<string>;
    savingBlock: _angular_core.WritableSignal<boolean>;
    unblockingId: _angular_core.WritableSignal<number | null>;
    bulkOpen: _angular_core.WritableSignal<boolean>;
    bulkError: _angular_core.WritableSignal<string>;
    bulkSaving: _angular_core.WritableSignal<boolean>;
    purgeOpen: _angular_core.WritableSignal<boolean>;
    purgeMode: _angular_core.WritableSignal<"all" | "selected" | "older">;
    purgeError: _angular_core.WritableSignal<string>;
    purgeSaving: _angular_core.WritableSignal<boolean>;
    ngOnInit(): void;
    load(): void;
    loadStats(): void;
    applyFilters(): void;
    clearFilters(): void;
    goToPage(page: number): void;
    isSelected(id: number): boolean;
    toggleSelection(id: number): void;
    toggleAll(): void;
    openDetail(item: SecurityAudit): void;
    closeDetail(): void;
    openBlock(item: SecurityAudit): void;
    closeBlock(): void;
    submitBlock(request: SecurityBlockRequest): void;
    /** Desactiva el bloqueo del intento y restaura su decisión original. */
    unblock(item: SecurityAudit): void;
    /** Revisa uno o varios intentos seleccionados. */
    reviewSelection(status: ReviewStatus): void;
    openPurge(mode: "selected" | "all" | "older"): void;
    closePurge(): void;
    submitPurge(olderDays?: number): void;
    openBulk(): void;
    closeBulk(): void;
    submitBulk(includeSubnet: boolean): void;
    exportCsv(): void;
    reasonLabel: typeof reasonLabel;
    signalLabel: typeof signalLabel;
    eventLabel: typeof eventLabel;
    private filters;
    private finishReview;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SecurityAuditComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SecurityAuditComponent, "app-security-audit", never, {}, {}, never, never, true, never>;
}

interface JsonImportPreview {
    valid: number;
    invalid: number;
    errors: string[];
    sample: string[];
}
interface JsonImportProgress {
    done: number;
    total: number;
}
/** Campo del JSON que se muestra como leyenda en el diálogo de importación. */
interface JsonImportField {
    name: string;
    required?: boolean;
    detail: string;
}

type CountryOperation = "enable" | "disable";
declare class SecurityCountriesComponent implements OnInit {
    readonly pageSize = 10;
    private service;
    private notifications;
    items: _angular_core.WritableSignal<CountryRule[]>;
    loading: _angular_core.WritableSignal<boolean>;
    error: _angular_core.WritableSignal<string>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    status: string;
    catalog: _angular_core.WritableSignal<CountryCatalogItem[]>;
    selectedIds: _angular_core.WritableSignal<number[]>;
    readonly selectedCount: _angular_core.Signal<number>;
    readonly dialogTitle: _angular_core.Signal<string>;
    dialogOpen: _angular_core.WritableSignal<boolean>;
    editing: _angular_core.WritableSignal<CountryRule | null>;
    saving: _angular_core.WritableSignal<boolean>;
    dialogError: _angular_core.WritableSignal<string>;
    form: {
        mode: "single" | "bulk";
        code: string;
        codes: string;
        status: "active" | "inactive";
        notes: string;
    };
    readonly importExample = "{\n  \"defaults\": { \"status\": \"active\" },\n  \"items\": [\n    { \"code\": \"CO\" },\n    { \"code\": \"MX\", \"notes\": \"Convenio regional\" }\n  ]\n}";
    readonly importFields: JsonImportField[];
    importOpen: _angular_core.WritableSignal<boolean>;
    importSaving: _angular_core.WritableSignal<boolean>;
    importError: _angular_core.WritableSignal<string>;
    importPreview: _angular_core.WritableSignal<JsonImportPreview | null>;
    importProgress: _angular_core.WritableSignal<JsonImportProgress | null>;
    private importItems;
    ngOnInit(): void;
    load(): void;
    loadCatalog(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    isSelected(id: number): boolean;
    toggleSelection(id: number): void;
    toggleAll(): void;
    openCreate(): void;
    openEdit(item: CountryRule): void;
    closeDialog(): void;
    openImport(): void;
    closeImport(): void;
    clearImportPreview(): void;
    onImportParsed(payload: unknown): void;
    confirmImport(): Promise<void>;
    private prepareImport;
    save(form: NgForm, _event?: Event): void;
    runBulk(operation: CountryOperation): void;
    toggleStatus(item: CountryRule): void;
    remove(item: CountryRule): void;
    private emptyForm;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SecurityCountriesComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SecurityCountriesComponent, "app-security-countries", never, {}, {}, never, never, true, never>;
}

declare class SecurityBlockedEmailsComponent implements OnInit {
    readonly pageSize = 10;
    readonly blockReasons: {
        value: string;
        label: string;
    }[];
    private service;
    private notifications;
    items: _angular_core.WritableSignal<BlockedEmail[]>;
    loading: _angular_core.WritableSignal<boolean>;
    error: _angular_core.WritableSignal<string>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    kind: string;
    status: string;
    dialogOpen: _angular_core.WritableSignal<boolean>;
    saving: _angular_core.WritableSignal<boolean>;
    dialogError: _angular_core.WritableSignal<string>;
    form: {
        kind: BlockedEmailKind;
        value: string;
        reason: string;
        notes: string;
    };
    readonly importExample = "{\n  \"defaults\": { \"reason\": \"import\" },\n  \"items\": [\n    { \"value\": \"bot@ejemplo.com\" },\n    { \"value\": \"correo-temporal.com\", \"kind\": \"domain\" }\n  ]\n}";
    readonly importFields: JsonImportField[];
    importOpen: _angular_core.WritableSignal<boolean>;
    importSaving: _angular_core.WritableSignal<boolean>;
    importError: _angular_core.WritableSignal<string>;
    importPreview: _angular_core.WritableSignal<JsonImportPreview | null>;
    importProgress: _angular_core.WritableSignal<JsonImportProgress | null>;
    private importItems;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    openCreate(): void;
    closeDialog(): void;
    openImport(): void;
    closeImport(): void;
    clearImportPreview(): void;
    onImportParsed(payload: unknown): void;
    confirmImport(): Promise<void>;
    private prepareImport;
    save(form: NgForm, _event?: Event): void;
    toggleStatus(item: BlockedEmail): void;
    remove(item: BlockedEmail): void;
    private emptyForm;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SecurityBlockedEmailsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SecurityBlockedEmailsComponent, "app-security-blocked-emails", never, {}, {}, never, never, true, never>;
}

declare class SecurityBlockedIpsComponent implements OnInit {
    readonly pageSize = 10;
    readonly blockReasons: {
        value: string;
        label: string;
    }[];
    private service;
    private notifications;
    items: _angular_core.WritableSignal<BlockedIp[]>;
    loading: _angular_core.WritableSignal<boolean>;
    error: _angular_core.WritableSignal<string>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    kind: string;
    status: string;
    dialogOpen: _angular_core.WritableSignal<boolean>;
    saving: _angular_core.WritableSignal<boolean>;
    dialogError: _angular_core.WritableSignal<string>;
    form: {
        kind: BlockedIpKind;
        value: string;
        reason: string;
        country: string;
        notes: string;
    };
    readonly importExample = "{\n  \"defaults\": { \"reason\": \"import\" },\n  \"items\": [\n    { \"value\": \"190.85.1.2\" },\n    { \"value\": \"203.0.113.0/24\", \"kind\": \"cidr\", \"country\": \"CO\" }\n  ]\n}";
    readonly importFields: JsonImportField[];
    importOpen: _angular_core.WritableSignal<boolean>;
    importSaving: _angular_core.WritableSignal<boolean>;
    importError: _angular_core.WritableSignal<string>;
    importPreview: _angular_core.WritableSignal<JsonImportPreview | null>;
    importProgress: _angular_core.WritableSignal<JsonImportProgress | null>;
    private importItems;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    openCreate(): void;
    closeDialog(): void;
    openImport(): void;
    closeImport(): void;
    clearImportPreview(): void;
    onImportParsed(payload: unknown): void;
    confirmImport(): Promise<void>;
    private prepareImport;
    save(form: NgForm, _event?: Event): void;
    toggleStatus(item: BlockedIp): void;
    remove(item: BlockedIp): void;
    private emptyForm;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SecurityBlockedIpsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SecurityBlockedIpsComponent, "app-security-blocked-ips", never, {}, {}, never, never, true, never>;
}

declare class SecurityExceptionsComponent implements OnInit {
    readonly pageSize = 10;
    readonly kindLabels: Record<ExceptionKind, string>;
    readonly kinds: ExceptionKind[];
    private service;
    private notifications;
    items: _angular_core.WritableSignal<SecurityException[]>;
    loading: _angular_core.WritableSignal<boolean>;
    error: _angular_core.WritableSignal<string>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    kind: string;
    status: string;
    dialogOpen: _angular_core.WritableSignal<boolean>;
    editing: _angular_core.WritableSignal<SecurityException | null>;
    saving: _angular_core.WritableSignal<boolean>;
    dialogError: _angular_core.WritableSignal<string>;
    form: {
        kind: ExceptionKind;
        value: string;
        status: "active" | "inactive";
        notes: string;
    };
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    openCreate(): void;
    openEdit(item: SecurityException): void;
    closeDialog(): void;
    save(form: NgForm, _event?: Event): void;
    toggleStatus(item: SecurityException): void;
    remove(item: SecurityException): void;
    placeholder(): string;
    private emptyForm;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SecurityExceptionsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SecurityExceptionsComponent, "app-security-exceptions", never, {}, {}, never, never, true, never>;
}

type PushPlatform = 'android' | 'ios' | 'desktop' | 'other';
type PushDeviceStatus = 'online' | 'offline' | 'invalid';
type PushAccountType = 'user' | 'employee';
type PushDeliveryStatus = 'sent' | 'failed' | 'invalid';
interface PushConfig {
    enabled: boolean;
    publicKey: string;
    onlineThresholdMs: number;
    heartbeatIntervalMs: number;
    maxDevicesPerAccount?: number;
}
interface PushDevice {
    id: number;
    accountType: PushAccountType;
    accountId: number;
    accountName: string;
    accountEmail: string;
    companyId: number | null;
    label: string;
    platform: PushPlatform;
    status: PushDeviceStatus;
    canReceivePush: boolean;
    lastHeartbeatAt: string | null;
    lastPushAt: string | null;
    lastPushStatus: string | null;
    failureCount: number;
    revokedAt: string | null;
    revokedReason: string | null;
    createdAt: string | null;
    updatedAt: string | null;
    userAgent?: string;
    recordStatus?: string;
}
interface PushMineResponse {
    enabled: boolean;
    devices: PushDevice[];
    serverTime: string;
    onlineThresholdMs: number;
}
interface PushSummary {
    total: number;
    online: number;
    offline: number;
    invalid: number;
    enabled: boolean;
    onlineThresholdMs: number;
}
interface PushDeviceListResponse extends PaginatedResponse<PushDevice> {
    summary: PushSummary;
}
interface PushRegistrationPayload {
    endpoint: string;
    keys: {
        p256dh: string;
        auth: string;
    };
    label?: string;
    platform?: PushPlatform;
}
interface PushRegisterResponse {
    device: PushDevice;
    created?: boolean;
}
interface PushHeartbeatResponse {
    active: boolean;
    device: PushDevice;
}
interface PushInboxItem {
    campaignId: number;
    title: string;
    body: string;
    url: string;
    tag: string;
    sentAt: string | null;
    createdAt?: string | null;
    isRead: boolean;
}
interface PushInboxResponse {
    items: PushInboxItem[];
    unread: number;
    pagination?: {
        page: number;
        limit: number;
        total: number;
        totalPages: number;
        hasNext: boolean;
        hasPrev: boolean;
    };
}
interface PushMarkReadResponse {
    campaignId: number;
    readAt: string;
}
interface PushSendPayload {
    target: 'all' | 'devices';
    deviceIds?: number[];
    title: string;
    body: string;
    url?: string;
    tag?: string;
}
interface PushCampaign {
    id: number;
    title: string;
    body: string;
    url: string;
    tag: string;
    targetType: 'all' | 'devices';
    total: number;
    sent: number;
    failed: number;
    invalid: number;
    createdAt?: string | null;
    updatedAt?: string | null;
}
interface PushDelivery {
    id: number;
    campaignId: number;
    deviceId: number;
    deviceLabel: string;
    accountType: PushAccountType;
    accountId: number;
    accountName: string;
    accountEmail: string;
    status: PushDeliveryStatus;
    errorCode: string;
    errorMessage: string;
    sentAt: string | null;
    createdAt?: string | null;
}
interface PushCampaignDetail extends PushCampaign {
    deliveries: PushDelivery[];
}
interface PushSendResponse {
    campaign: PushCampaign;
    results: {
        total: number;
        sent: number;
        failed: number;
        invalid: number;
    };
}
declare class PushService {
    private readonly api;
    getConfig(): Observable<PushConfig>;
    register(payload: PushRegistrationPayload): Observable<PushRegisterResponse>;
    heartbeat(deviceId: number): Observable<PushHeartbeatResponse>;
    listMine(): Observable<PushMineResponse>;
    unregisterOwn(deviceId: number): Observable<unknown>;
    listInbox(params?: {
        page?: number;
        limit?: number;
    }): Observable<PushInboxResponse>;
    markInboxRead(campaignId: number): Observable<PushMarkReadResponse>;
    markAllInboxRead(): Observable<unknown>;
    removeInboxItem(campaignId: number): Observable<unknown>;
    listDevices(params?: Record<string, unknown>): Observable<PushDeviceListResponse>;
    getDevice(id: number): Observable<PushDevice>;
    removeDevice(id: number): Observable<unknown>;
    send(payload: PushSendPayload): Observable<PushSendResponse>;
    listCampaigns(params?: Record<string, unknown>): Observable<PaginatedResponse<PushCampaign>>;
    getCampaign(id: number): Observable<PushCampaignDetail>;
    removeCampaign(id: number): Observable<unknown>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<PushService>;
}

type PushClientErrorCode = 'unsupported' | 'denied' | 'subscribe_failed';
declare class PushClientError extends Error {
    readonly code: PushClientErrorCode;
    constructor(code: PushClientErrorCode, message: string);
}
declare function detectPushPlatform(): PushPlatform;
declare function detectDeviceLabel(): string;
/**
 * Cliente Web Push del navegador: encapsula permiso, Service Worker,
 * suscripción y conversión al contrato de `POST /foundation/push/devices`.
 */
declare class PushClientService {
    isSupported(): boolean;
    permission(): NotificationPermission;
    getExistingSubscription(): Promise<PushSubscription | null>;
    subscribe(publicKey: string): Promise<PushRegistrationPayload>;
    unsubscribe(): Promise<void>;
    toPayload(subscription: PushSubscription): PushRegistrationPayload;
    private requestPermission;
    private keyAsBase64Url;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushClientService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<PushClientService>;
}

/**
 * Estado de Web Push del dispositivo actual para la sesión abierta.
 *
 * Vive en la raíz para que el heartbeat de presencia siga corriendo mientras
 * la app esté visible aunque el usuario no esté en su perfil. El registro y la
 * baja siempre requieren una acción explícita del usuario.
 */
declare class PushDeviceSessionService {
    private readonly push;
    private readonly client;
    private readonly notifications;
    private readonly authStore;
    private heartbeatTimer;
    private started;
    private generation;
    readonly supported: _angular_core.WritableSignal<boolean>;
    readonly config: _angular_core.WritableSignal<PushConfig | null>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly busy: _angular_core.WritableSignal<boolean>;
    readonly devices: _angular_core.WritableSignal<PushDevice[]>;
    readonly currentDeviceId: _angular_core.WritableSignal<number | null>;
    readonly currentStatus: _angular_core.WritableSignal<PushDeviceStatus | null>;
    readonly permissionDenied: _angular_core.WritableSignal<boolean>;
    readonly isSuperAdmin: _angular_core.Signal<any>;
    readonly visible: _angular_core.Signal<boolean>;
    readonly currentDevice: _angular_core.Signal<PushDevice | null>;
    readonly activeHere: _angular_core.Signal<boolean>;
    readonly statusTitle: _angular_core.Signal<"Notificaciones desactivadas en este dispositivo" | "Notificaciones activas" | "Notificaciones activas · sin conexión reciente" | "Notificaciones activas en este dispositivo">;
    readonly statusDetail: _angular_core.Signal<"Actívalas para recibir avisos importantes aunque no tengas la aplicación abierta." | "El dispositivo no ha reportado recientemente, pero seguirá recibiendo los envíos." | "Recibirás avisos en este dispositivo mientras la suscripción esté vigente.">;
    start(): Promise<void>;
    stop(): void;
    onVisibilityChange(): void;
    onOnline(): void;
    activate(): Promise<void>;
    deactivateCurrent(): Promise<void>;
    removeDevice(device: PushDevice): Promise<void>;
    private syncState;
    private startHeartbeat;
    private stopHeartbeat;
    private sendHeartbeat;
    private handleRevoked;
    private refreshMine;
    private saveStored;
    private clearStored;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushDeviceSessionService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<PushDeviceSessionService>;
}

/**
 * Bandeja de avisos push de la cuenta abierta. Mantiene el contador de no
 * leídos de la campanita alineado entre dispositivos y expone las acciones
 * para abrir el panel y marcar avisos como leídos.
 */
declare class PushInboxService {
    private readonly push;
    private readonly authStore;
    private readonly notifications;
    private pollTimer;
    private started;
    private generation;
    private mutationVersion;
    readonly items: _angular_core.WritableSignal<PushInboxItem[]>;
    readonly unread: _angular_core.WritableSignal<number>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly refreshing: _angular_core.WritableSignal<boolean>;
    readonly loaded: _angular_core.WritableSignal<boolean>;
    readonly error: _angular_core.WritableSignal<boolean>;
    readonly panelOpen: _angular_core.WritableSignal<boolean>;
    readonly detailItem: _angular_core.WritableSignal<PushInboxItem | null>;
    readonly busy: _angular_core.WritableSignal<boolean>;
    readonly isSuperAdmin: _angular_core.Signal<any>;
    readonly eligible: _angular_core.Signal<boolean>;
    readonly hasUnread: _angular_core.Signal<boolean>;
    readonly badge: _angular_core.Signal<string>;
    start(): Promise<void>;
    stop(): void;
    onVisibilityChange(): void;
    onOnline(): void;
    setPanelOpen(open: boolean): void;
    togglePanel(): void;
    closePanel(): void;
    openDetail(item: PushInboxItem): void;
    closeDetail(): void;
    refresh(): Promise<void>;
    markRead(item: PushInboxItem): Promise<void>;
    markAllRead(): Promise<void>;
    deleteItem(item: PushInboxItem): Promise<void>;
    private startPolling;
    private stopPolling;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushInboxService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<PushInboxService>;
}

/**
 * Aviso del dashboard para activar Web Push sin ir a Perfil → Seguridad.
 * El diálogo nativo del navegador solo puede abrirse tras un clic, por eso se
 * ofrece un botón visible; si el permiso está bloqueado, explica cómo habilitarlo.
 */
declare class PushActivationBannerComponent {
    readonly state: PushDeviceSessionService;
    private readonly dismissed;
    readonly show: _angular_core.Signal<boolean>;
    activate(): void;
    dismiss(): void;
    private readDismissed;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushActivationBannerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PushActivationBannerComponent, "app-push-activation-banner", never, {}, {}, never, never, true, never>;
}

/** Diálogo con el detalle de una notificación push y sus acciones por cuenta. */
declare class PushNotificationDetailDialogComponent {
    readonly inbox: PushInboxService;
    private readonly confirm;
    private readonly router;
    onEscape(): void;
    close(): void;
    hasLink(item: PushInboxItem): boolean;
    markViewed(item: PushInboxItem): Promise<void>;
    remove(item: PushInboxItem): Promise<void>;
    openLink(item: PushInboxItem): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushNotificationDetailDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PushNotificationDetailDialogComponent, "app-push-notification-detail-dialog", never, {}, {}, never, never, true, never>;
}

/** Campanita del layout con bandeja de avisos push de la cuenta actual. */
declare class PushNotificationsBellComponent {
    readonly inbox: PushInboxService;
    private readonly router;
    private readonly destroyRef;
    private readonly bellButton;
    private readonly panel;
    constructor();
    toggle(): void;
    close(): void;
    onEscape(): void;
    openItem(item: PushInboxItem): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushNotificationsBellComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PushNotificationsBellComponent, "app-push-notifications-bell", never, {}, {}, never, never, true, never>;
}

declare class PushNotificationsCardComponent {
    readonly state: PushDeviceSessionService;
    isCurrent(device: PushDevice): boolean;
    platformIcon(platform: PushPlatform): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PushNotificationsCardComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PushNotificationsCardComponent, "app-push-notifications-card", never, {}, {}, never, never, true, never>;
}

interface SendDialogState {
    target: "all" | "devices";
    deviceIds: number[];
    label: string;
}
declare class SuperadminPushComponent implements OnInit {
    private readonly push;
    private readonly notifications;
    private readonly confirm;
    readonly pageSize = 10;
    readonly campaignPageSize = 10;
    devices: _angular_core.WritableSignal<PushDevice[]>;
    summary: _angular_core.WritableSignal<PushSummary>;
    loading: _angular_core.WritableSignal<boolean>;
    page: _angular_core.WritableSignal<number>;
    pageCount: _angular_core.WritableSignal<number>;
    total: _angular_core.WritableSignal<number>;
    search: string;
    statusFilter: string;
    accountTypeFilter: string;
    platformFilter: string;
    selected: _angular_core.WritableSignal<ReadonlySet<number>>;
    campaigns: _angular_core.WritableSignal<PushCampaign[]>;
    campaignsLoading: _angular_core.WritableSignal<boolean>;
    campaignsPage: _angular_core.WritableSignal<number>;
    campaignsPageCount: _angular_core.WritableSignal<number>;
    campaignsTotal: _angular_core.WritableSignal<number>;
    sendDialog: _angular_core.WritableSignal<SendDialogState | null>;
    sending: _angular_core.WritableSignal<boolean>;
    sendTitle: string;
    sendBody: string;
    sendUrl: string;
    sendTag: string;
    campaignDetail: _angular_core.WritableSignal<PushCampaignDetail | null>;
    campaignDetailLoading: _angular_core.WritableSignal<boolean>;
    readonly selectedCount: _angular_core.Signal<number>;
    readonly selectableDevices: _angular_core.Signal<PushDevice[]>;
    readonly allSelected: _angular_core.Signal<boolean>;
    readonly deliverableCount: _angular_core.Signal<number>;
    readonly canSendAll: _angular_core.Signal<boolean>;
    readonly onlineWindowMinutes: _angular_core.Signal<number>;
    ngOnInit(): void;
    onEscape(): void;
    loadDevices(): void;
    applyFilters(): void;
    reload(): void;
    goToPage(next: number): void;
    isSelected(id: number): boolean;
    toggleSelect(id: number, checked: boolean): void;
    toggleSelectAll(checked: boolean): void;
    openSendAll(): void;
    openSendSelected(): void;
    openSendToDevice(device: PushDevice): void;
    closeSendDialog(): void;
    submitSend(form: NgForm, _event?: Event): Promise<void>;
    removeDevice(device: PushDevice): Promise<void>;
    removeSelected(): Promise<void>;
    loadCampaigns(page?: number): void;
    goToCampaignPage(next: number): void;
    openCampaignDetail(campaign: PushCampaign): void;
    closeCampaignDetail(): void;
    removeCampaign(campaign: PushCampaign): Promise<void>;
    accountTypeLabel(accountType: string): string;
    platformLabel(platform: string): string;
    platformIcon(platform: string): string;
    statusLabel(status: string): string;
    deliveryStatusLabel(status: string): string;
    private openSendDialog;
    private resetSendForm;
    private removeFromSelection;
    private pruneSelection;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuperadminPushComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuperadminPushComponent, "app-superadmin-push", never, {}, {}, never, never, true, never>;
}

interface BusinessProfileChanges {
    companyName: string;
    logoUrl: string;
    whatsapp: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    nitVerificationDigit: string;
    fiscalAddress: string;
    fiscalCity: string;
    fiscalDepartment: string;
    taxRegime: string;
    invoiceResolutionNumber: string;
    invoiceResolutionDate: string;
    invoicePrefix: string;
    invoiceRangeFrom: string;
    invoiceRangeTo: string;
    invoiceResolutionValidFrom: string;
    invoiceResolutionValidUntil: string;
}
interface BusinessProfileForm extends Omit<BusinessProfileChanges, "logoUrl"> {
    logoUrl: string;
}
declare class BusinessProfileSectionComponent {
    readonly companyName: _angular_core.InputSignal<string>;
    readonly logoUrl: _angular_core.InputSignal<string>;
    readonly whatsapp: _angular_core.InputSignal<string>;
    readonly phone: _angular_core.InputSignal<string>;
    readonly documentType: _angular_core.InputSignal<string>;
    readonly documentNumber: _angular_core.InputSignal<string>;
    readonly nitVerificationDigit: _angular_core.InputSignal<string>;
    readonly fiscalAddress: _angular_core.InputSignal<string>;
    readonly fiscalCity: _angular_core.InputSignal<string>;
    readonly fiscalDepartment: _angular_core.InputSignal<string>;
    readonly taxRegime: _angular_core.InputSignal<string>;
    readonly invoiceResolutionNumber: _angular_core.InputSignal<string>;
    readonly invoiceResolutionDate: _angular_core.InputSignal<string>;
    readonly invoicePrefix: _angular_core.InputSignal<string>;
    readonly invoiceRangeFrom: _angular_core.InputSignal<string>;
    readonly invoiceRangeTo: _angular_core.InputSignal<string>;
    readonly invoiceResolutionValidFrom: _angular_core.InputSignal<string>;
    readonly invoiceResolutionValidUntil: _angular_core.InputSignal<string>;
    readonly saving: _angular_core.InputSignal<boolean>;
    readonly saveChanges: _angular_core.OutputEmitterRef<BusinessProfileChanges>;
    readonly name: _angular_core.WritableSignal<string>;
    readonly logo: _angular_core.WritableSignal<string>;
    readonly whatsappValue: _angular_core.WritableSignal<string>;
    readonly form: _angular_core.WritableSignal<BusinessProfileForm>;
    readonly logoError: _angular_core.WritableSignal<string>;
    constructor();
    setField(field: keyof BusinessProfileForm, value: string): void;
    onLogoSelected(event: Event): void;
    removeLogo(): void;
    submit(ngForm: NgForm, _event?: Event): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BusinessProfileSectionComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BusinessProfileSectionComponent, "app-business-profile-section", never, { "companyName": { "alias": "companyName"; "required": false; "isSignal": true; }; "logoUrl": { "alias": "logoUrl"; "required": false; "isSignal": true; }; "whatsapp": { "alias": "whatsapp"; "required": false; "isSignal": true; }; "phone": { "alias": "phone"; "required": false; "isSignal": true; }; "documentType": { "alias": "documentType"; "required": false; "isSignal": true; }; "documentNumber": { "alias": "documentNumber"; "required": false; "isSignal": true; }; "nitVerificationDigit": { "alias": "nitVerificationDigit"; "required": false; "isSignal": true; }; "fiscalAddress": { "alias": "fiscalAddress"; "required": false; "isSignal": true; }; "fiscalCity": { "alias": "fiscalCity"; "required": false; "isSignal": true; }; "fiscalDepartment": { "alias": "fiscalDepartment"; "required": false; "isSignal": true; }; "taxRegime": { "alias": "taxRegime"; "required": false; "isSignal": true; }; "invoiceResolutionNumber": { "alias": "invoiceResolutionNumber"; "required": false; "isSignal": true; }; "invoiceResolutionDate": { "alias": "invoiceResolutionDate"; "required": false; "isSignal": true; }; "invoicePrefix": { "alias": "invoicePrefix"; "required": false; "isSignal": true; }; "invoiceRangeFrom": { "alias": "invoiceRangeFrom"; "required": false; "isSignal": true; }; "invoiceRangeTo": { "alias": "invoiceRangeTo"; "required": false; "isSignal": true; }; "invoiceResolutionValidFrom": { "alias": "invoiceResolutionValidFrom"; "required": false; "isSignal": true; }; "invoiceResolutionValidUntil": { "alias": "invoiceResolutionValidUntil"; "required": false; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; }, { "saveChanges": "saveChanges"; }, never, never, true, never>;
}

interface UserProfileSecurity {
    loginAttempts: number;
    lastLockedAt: string | null;
    lockedUntil: string | null;
    lastLoginAt: string | null;
}
interface UserProfile {
    id: number;
    fullName: string;
    email: string;
    roles: string[];
    security: UserProfileSecurity;
    createdAt: string;
    updatedAt: string;
    companyName?: string;
    businessType?: "retail" | "restaurant";
    logoUrl?: string;
    whatsapp?: string;
    phone?: string;
    documentType?: string;
    documentNumber?: string;
    nitVerificationDigit?: string;
    fiscalAddress?: string;
    fiscalCity?: string;
    fiscalDepartment?: string;
    taxRegime?: string;
    invoiceResolutionNumber?: string;
    invoiceResolutionDate?: string;
    invoicePrefix?: string;
    invoiceRangeFrom?: string;
    invoiceRangeTo?: string;
    invoiceResolutionValidFrom?: string;
    invoiceResolutionValidUntil?: string;
}

interface ProfileIdentityChanges {
    fullName: string;
}

interface PasswordChange {
    currentPassword: string;
    newPassword: string;
    turnstileToken?: string;
}

type ProfileTabId = "personal" | "business" | "plan" | "payments" | "security";
interface ProfileTab {
    id: ProfileTabId;
    label: string;
    icon: string;
}
declare class ProfileComponent implements OnInit {
    private api;
    private notifications;
    private authStore;
    readonly limits: LimitsService;
    profile: _angular_core.WritableSignal<UserProfile | null>;
    loading: _angular_core.WritableSignal<boolean>;
    savingProfile: _angular_core.WritableSignal<boolean>;
    savingBusinessProfile: _angular_core.WritableSignal<boolean>;
    passwordDialogVisible: _angular_core.WritableSignal<boolean>;
    savingPassword: _angular_core.WritableSignal<boolean>;
    passwordError: _angular_core.WritableSignal<string | null>;
    activeTab: _angular_core.WritableSignal<ProfileTabId>;
    readonly tabs: _angular_core.Signal<ProfileTab[]>;
    /** Base del endpoint de perfil según el tipo de sesión (empresa o empleado). */
    private get base();
    get showBusinessSettings(): boolean;
    /** El plan es del tenant: solo lo ve el titular, no empleados ni superadmin. */
    get showPlanSection(): boolean;
    /** Pagos del tenant: solo el ADMIN titular (la API responde 403 a otros roles). */
    get showPaymentsSection(): boolean;
    ngOnInit(): void;
    private loadPlan;
    loadProfile(): void;
    saveProfile({ fullName }: ProfileIdentityChanges): void;
    saveBusinessProfile(changes: BusinessProfileChanges): void;
    selectTab(tab: ProfileTabId): void;
    onTabKeydown(event: KeyboardEvent, index: number): void;
    openPasswordDialog(): void;
    changePassword({ currentPassword, newPassword, turnstileToken }: PasswordChange): void;
    closePasswordDialog(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ProfileComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ProfileComponent, "app-profile", never, {}, {}, never, never, true, never>;
}

declare const foundationProfileRoutes: Routes;

declare class BarcodeCameraBarComponent implements OnChanges {
    private readonly camera;
    private readonly destroyRef;
    private readonly videoRef;
    readonly label: _angular_core.InputSignal<string>;
    /** Texto visible junto al icono cuando `withLabel` está activo. */
    readonly text: _angular_core.InputSignal<string>;
    /** Muestra texto junto al icono en vez de un botón solo-icono. */
    readonly withLabel: _angular_core.InputSignal<boolean>;
    /** Oculta el botón cuando otro componente abre la cámara por nosotros. */
    readonly showTrigger: _angular_core.InputSignal<boolean>;
    /** Cambiar el token abre la cámara (usado por el icono del topbar). */
    openToken: number;
    readonly supported: _angular_core.WritableSignal<boolean>;
    readonly open: _angular_core.WritableSignal<boolean>;
    readonly starting: _angular_core.WritableSignal<boolean>;
    readonly error: _angular_core.WritableSignal<string | null>;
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
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeCameraBarComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BarcodeCameraBarComponent, "app-barcode-camera-bar", never, { "label": { "alias": "label"; "required": false; "isSignal": true; }; "text": { "alias": "text"; "required": false; "isSignal": true; }; "withLabel": { "alias": "withLabel"; "required": false; "isSignal": true; }; "showTrigger": { "alias": "showTrigger"; "required": false; "isSignal": true; }; "openToken": { "alias": "openToken"; "required": false; }; }, { "scanned": "scanned"; }, never, never, true, never>;
}

declare class BarcodeConfigDialogComponent implements OnChanges, OnDestroy {
    private readonly configService;
    private readonly scannerService;
    private readonly destroyRef;
    visible: boolean;
    visibleChange: EventEmitter<boolean>;
    readonly config: _angular_core.Signal<BarcodeConfig>;
    readonly sensitivities: _nemkit_foundation_web.BarcodeSensitivity[];
    readonly sensitivity: _angular_core.Signal<"high" | "low" | "medium">;
    readonly testCode: _angular_core.WritableSignal<string | null>;
    readonly statusLabel: _angular_core.Signal<"Pistola activa · escaneo detectado hace poco" | "Configurada · sin actividad reciente" | "Captura global desactivada" | "Sin actividad todavía">;
    readonly statusTone: _angular_core.Signal<_nemkit_foundation_web.BarcodeScannerState>;
    constructor();
    ngOnChanges(changes: SimpleChanges): void;
    ngOnDestroy(): void;
    update(patch: Partial<BarcodeConfig>): void;
    updateTerminator(value: BarcodeTerminator): void;
    setSensitivity(value: string): void;
    reset(): void;
    close(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeConfigDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BarcodeConfigDialogComponent, "app-barcode-config-dialog", never, { "visible": { "alias": "visible"; "required": false; }; }, { "visibleChange": "visibleChange"; }, never, never, true, never>;
}

/**
 * Aviso descartable que hace visible el escaneo (pistola o cámara). Aparece una
 * sola vez por navegador y desaparece cuando el escáner ya está en uso.
 */
declare class BarcodeDiscoveryBannerComponent {
    private readonly scanner;
    private readonly tools;
    private readonly dismissed;
    /** El banner sobra si la pistola ya está activa o configurada. */
    private readonly scannerReady;
    readonly visible: _angular_core.Signal<boolean>;
    testCamera(): void;
    openConfig(): void;
    dismiss(): void;
    private readDismissed;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeDiscoveryBannerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BarcodeDiscoveryBannerComponent, "app-barcode-discovery-banner", never, {}, {}, never, never, true, never>;
}

/**
 * Ventanas compartidas de escaneo. Se montan en la raíz del shell (no dentro
 * del topbar) para que la cámara y el diálogo queden por encima de la barra
 * móvil y de cualquier otro contexto de apilado.
 */
declare class BarcodeOverlaysComponent {
    private readonly dispatcher;
    private readonly notifications;
    readonly tools: BarcodeToolsService;
    /** La cámara del header entrega el código al contexto activo. */
    onCameraScanned(code: string): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeOverlaysComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BarcodeOverlaysComponent, "app-barcode-overlays", never, {}, {}, never, never, true, never>;
}

/**
 * Control inline de escaneo para páginas operativas: muestra el estado de la
 * pistola (actividad reciente) y el acceso a la cámara. La pistola HID no se
 * puede detectar como dispositivo desde el navegador; el estado refleja si ha
 * enviado códigos recientemente.
 */
declare class BarcodeScanToolsComponent {
    private readonly scanner;
    private readonly tools;
    /** Etiqueta accesible del botón de cámara. */
    readonly cameraLabel: _angular_core.InputSignal<string>;
    /** Texto visible del botón de cámara. */
    readonly cameraText: _angular_core.InputSignal<string>;
    /** Permite ocultar la segunda línea de estado en espacios muy reducidos. */
    readonly showStatusText: _angular_core.InputSignal<boolean>;
    readonly scanned: _angular_core.OutputEmitterRef<string>;
    readonly state: _angular_core.Signal<_nemkit_foundation_web.BarcodeScannerState>;
    readonly statusLabel: _angular_core.Signal<"Activa" | "Sin actividad" | "Desactivada" | "Escanea">;
    readonly statusTitle: _angular_core.Signal<"Pistola activa: escanea un código o haz clic para probarla" | "Pistola configurada sin actividad reciente: haz clic para probarla" | "Pistola desactivada: haz clic para activarla" | "Pistola lista: escanea un código o haz clic para configurarla">;
    openConfig(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeScanToolsComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BarcodeScanToolsComponent, "app-barcode-scan-tools", never, { "cameraLabel": { "alias": "cameraLabel"; "required": false; "isSignal": true; }; "cameraText": { "alias": "cameraText"; "required": false; "isSignal": true; }; "showStatusText": { "alias": "showStatusText"; "required": false; "isSignal": true; }; }, { "scanned": "scanned"; }, never, never, true, never>;
}

/**
 * Iconos del topbar. Solo abren las ventanas compartidas; las ventanas viven en
 * `<app-barcode-overlays>` para escapar del contexto de apilado del topbar.
 */
declare class BarcodeStatusComponent {
    private readonly scanner;
    private readonly camera;
    private readonly tools;
    readonly state: _angular_core.Signal<_nemkit_foundation_web.BarcodeScannerState>;
    readonly cameraSupported: _angular_core.WritableSignal<boolean>;
    readonly scannerTitle: _angular_core.Signal<"Pistola de códigos activa · clic para configurar o probar" | "Pistola configurada sin actividad reciente · clic para probar" | "Captura de pistola desactivada · clic para activar" | "Conectar o probar la pistola de códigos">;
    openConfig(): void;
    openCamera(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BarcodeStatusComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BarcodeStatusComponent, "app-barcode-status", never, {}, {}, never, never, true, never>;
}

/**
 * Pedido de escaneo hacia un diálogo. `seq` numera la petición porque el mismo
 * código puede escanearse dos veces seguidas: el contador fuerza el reenvío.
 */
interface ScanRequest {
    code: string;
    seq: number;
}
declare const EMPTY_SCAN: ScanRequest;
declare function nextScan(current: ScanRequest, code: string): ScanRequest;

declare class BackendStatusTagComponent {
    private endpoint;
    compact: _angular_core.InputSignal<boolean>;
    status: _angular_core.WritableSignal<_nemkit_foundation_web.EndpointStatus>;
    label: _angular_core.Signal<"Sin conexión" | "…" | "Verificando API" | "Secundario" | "Servidor secundario" | "Principal" | "Servidor principal" | "Despertando" | "Despertando servidor">;
    severity: _angular_core.Signal<"danger" | "warn" | "success" | "secondary">;
    icon: _angular_core.Signal<"pi pi-spin pi-spinner" | "pi pi-check-circle" | "pi pi-clock" | "pi pi-times-circle">;
    tooltip: _angular_core.Signal<"Comprobando conexión con la API" | "El servidor secundario está arrancando; el primer request puede tardar hasta 1 minuto" | "No se pudo conectar con ningún servidor. Revisa la red e inténtalo de nuevo" | "Servidor secundario en uso" | "Servidor principal en uso">;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<BackendStatusTagComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<BackendStatusTagComponent, "app-backend-status-tag", never, { "compact": { "alias": "compact"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

/** Motivos de cancelación de un pedido (deben coincidir con el backend). */
type CancelReason = "customer_left" | "order_error" | "out_of_stock" | "customer_changed" | "other";
declare const CANCEL_REASONS: Array<{
    value: CancelReason;
    label: string;
}>;
declare function cancelReasonLabel(value: string | undefined | null): string;

interface CancelOrderResult {
    reason: CancelReason;
    note: string;
}
/**
 * Diálogo para cancelar un pedido/venta con un motivo predefinido y una nota
 * opcional (obligatoria cuando el motivo es "Otro"). Reutilizable en cocina y
 * en la pantalla de ventas.
 */
declare class CancelOrderDialogComponent {
    readonly title: _angular_core.InputSignal<string>;
    readonly confirm: _angular_core.OutputEmitterRef<CancelOrderResult>;
    readonly cancel: _angular_core.OutputEmitterRef<void>;
    readonly reasons: {
        value: CancelReason;
        label: string;
    }[];
    reason: _angular_core.WritableSignal<CancelReason | null>;
    note: _angular_core.WritableSignal<string>;
    canConfirm(): boolean;
    submit(form: NgForm, _event?: Event): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<CancelOrderDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<CancelOrderDialogComponent, "app-cancel-order-dialog", never, { "title": { "alias": "title"; "required": false; "isSignal": true; }; }, { "confirm": "confirm"; "cancel": "cancel"; }, never, never, true, never>;
}

declare class ConfirmDialogComponent {
    confirmService: ConfirmService;
    onVisibleChange(visible: boolean): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ConfirmDialogComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ConfirmDialogComponent, "app-confirm-dialog", never, {}, {}, never, never, true, never>;
}

declare class ContentLoaderComponent {
    message: _angular_core.InputSignal<string>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ContentLoaderComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ContentLoaderComponent, "app-content-loader", never, { "message": { "alias": "message"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class LoadingBarComponent implements OnInit, OnDestroy {
    loading: LoadingService;
    private router;
    private routerSubscription?;
    ngOnInit(): void;
    ngOnDestroy(): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<LoadingBarComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<LoadingBarComponent, "app-loading-bar", never, {}, {}, never, never, true, never>;
}

declare const DEFAULT_PAGE_SIZE = 10;
declare class PaginationComponent {
    page: number;
    pageSize: number;
    totalItems: number;
    itemLabel: string;
    pageChange: EventEmitter<number>;
    get totalPages(): number;
    get firstItem(): number;
    get lastItem(): number;
    get canGoPrevious(): boolean;
    get canGoNext(): boolean;
    goTo(page: number): void;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PaginationComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PaginationComponent, "app-pagination", never, { "page": { "alias": "page"; "required": false; }; "pageSize": { "alias": "pageSize"; "required": false; }; "totalItems": { "alias": "totalItems"; "required": false; }; "itemLabel": { "alias": "itemLabel"; "required": false; }; }, { "pageChange": "pageChange"; }, never, never, true, never>;
}

declare class PlanLimitBannerComponent {
    label: _angular_core.InputSignal<string>;
    plan: _angular_core.InputSignal<string>;
    limit: _angular_core.InputSignal<LimitStatus | null>;
    readonly atLimit: _angular_core.Signal<boolean>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<PlanLimitBannerComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<PlanLimitBannerComponent, "app-plan-limit-banner", never, { "label": { "alias": "label"; "required": true; "isSignal": true; }; "plan": { "alias": "plan"; "required": true; "isSignal": true; }; "limit": { "alias": "limit"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ToastComponent {
    readonly notificationService: NotificationService;
    getIcon(severity: string): string;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ToastComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ToastComponent, "app-toast", never, {}, {}, never, never, true, never>;
}

declare function formatCurrency(value: number | null | undefined): string;

declare function formatDuration(ms: number): string;
declare function formatDurationShort(ms: number): string;

type ContactKind = 'customers' | 'suppliers' | 'contacts';
type ContactStatus = 'active' | 'inactive';
interface Contact {
    id: number;
    kind: 'customer' | 'supplier';
    code?: string;
    name: string;
    documentNumber?: string;
    phone?: string;
    email?: string;
    address?: string;
    status: ContactStatus;
}
interface ContactInput {
    name: string;
    documentNumber?: string;
    phone?: string;
    email?: string;
    address?: string;
}
interface RawContact {
    id?: number;
    code?: string;
    name?: string;
    fullName?: string;
    documentNumber?: string;
    phone?: string;
    email?: string;
    address?: string;
    status?: ContactStatus;
    kind?: 'customer' | 'supplier';
}
declare class ContactsService {
    private readonly api;
    list(kind: ContactKind, query?: Record<string, unknown>): Observable<PaginatedResponse<Contact>>;
    create(kind: ContactKind, input: ContactInput): Observable<ApiResponse<RawContact>>;
    update(kind: ContactKind, id: number, input: ContactInput): Observable<ApiResponse<RawContact>>;
    setStatus(kind: ContactKind, id: number, status: ContactStatus): Observable<ApiResponse<RawContact>>;
    private payload;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ContactsService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<ContactsService>;
}

declare class ContactsPageComponent implements OnInit {
    readonly kind: _angular_core.InputSignal<ContactKind>;
    readonly pageSize = 10;
    private readonly service;
    private readonly notifications;
    private readonly confirm;
    readonly contacts: _angular_core.WritableSignal<Contact[]>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly saving: _angular_core.WritableSignal<boolean>;
    readonly page: _angular_core.WritableSignal<number>;
    readonly pageCount: _angular_core.WritableSignal<number>;
    readonly total: _angular_core.WritableSignal<number>;
    readonly dialogOpen: _angular_core.WritableSignal<boolean>;
    readonly editingId: _angular_core.WritableSignal<number | null>;
    search: string;
    status: 'all' | 'active' | 'inactive';
    form: ContactInput;
    get title(): string;
    get singular(): string;
    get editable(): boolean;
    ngOnInit(): void;
    load(): void;
    applySearch(): void;
    goToPage(page: number): void;
    openCreate(): void;
    openEdit(contact: Contact): void;
    save(form: NgForm, _event?: Event): void;
    toggleStatus(contact: Contact): Promise<void>;
    private emptyForm;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ContactsPageComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ContactsPageComponent, "app-foundation-contacts-page", never, { "kind": { "alias": "kind"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}

declare class ContactsOverviewPageComponent {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<ContactsOverviewPageComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<ContactsOverviewPageComponent, "app-foundation-contacts-overview-page", never, {}, {}, never, never, true, never>;
}

/**
 * Rutas relativas para montar el directorio transversal dentro del espacio de
 * cualquier producto. El producto solo las agrega a sus rutas de rol.
 */
declare const foundationContactsRoutes: Routes;

declare class CustomersPageComponent {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<CustomersPageComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<CustomersPageComponent, "app-foundation-customers-page", never, {}, {}, never, never, true, never>;
}

declare class SuppliersPageComponent {
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<SuppliersPageComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<SuppliersPageComponent, "app-foundation-suppliers-page", never, {}, {}, never, never, true, never>;
}

type CashWithdrawalReason = 'operating_expense' | 'supplier_payment' | 'salary_advance' | 'owner_withdrawal' | 'petty_cash' | 'other';
type CashWithdrawalMethod = 'cash' | 'transfer' | 'nequi' | 'daviplata' | 'card';
interface CashWithdrawal {
    id: number;
    date: string;
    amount: number;
    reason: CashWithdrawalReason;
    beneficiary: string;
    method: CashWithdrawalMethod;
    reference: string;
    notes: string;
    recordedById?: number;
    recordedBySnapshot?: {
        name?: string;
    };
    createdAt?: string;
}
interface CashWithdrawalSummary {
    totals: {
        count: number;
        total: number;
        average: number;
    };
    byReason: Array<{
        reason: CashWithdrawalReason;
        label: string;
        count: number;
        total: number;
    }>;
}
interface CashWithdrawalFilters {
    from?: string;
    to?: string;
    reason?: CashWithdrawalReason | '';
    page?: number;
    limit?: number;
}
interface CashWithdrawalPayload {
    date: string;
    amount: number;
    reason: CashWithdrawalReason;
    beneficiary?: string;
    method?: CashWithdrawalMethod;
    reference?: string;
    notes?: string;
}
declare const CASH_WITHDRAWAL_REASONS: Array<{
    value: CashWithdrawalReason;
    label: string;
}>;
declare const CASH_WITHDRAWAL_METHODS: Array<{
    value: CashWithdrawalMethod;
    label: string;
}>;
declare class CashWithdrawalsService {
    private readonly api;
    list(filters: CashWithdrawalFilters): Observable<PaginatedResponse<CashWithdrawal>>;
    summary(from: string, to: string): Observable<ApiResponse<CashWithdrawalSummary>>;
    create(payload: CashWithdrawalPayload): Observable<ApiResponse<CashWithdrawal>>;
    remove(id: number): Observable<ApiResponse<unknown>>;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<CashWithdrawalsService, never>;
    static ɵprov: _angular_core.ɵɵInjectableDeclaration<CashWithdrawalsService>;
}

declare class CashWithdrawalsPageComponent implements OnInit {
    readonly pageSize = 10;
    readonly reasons: {
        value: CashWithdrawalReason;
        label: string;
    }[];
    readonly methods: {
        value: CashWithdrawalMethod;
        label: string;
    }[];
    private readonly service;
    private readonly confirm;
    private readonly notifications;
    private readonly formBuilder;
    private readonly destroyRef;
    readonly records: _angular_core.WritableSignal<CashWithdrawal[]>;
    readonly summary: _angular_core.WritableSignal<CashWithdrawalSummary | null>;
    readonly loading: _angular_core.WritableSignal<boolean>;
    readonly saving: _angular_core.WritableSignal<boolean>;
    readonly page: _angular_core.WritableSignal<number>;
    readonly total: _angular_core.WritableSignal<number>;
    readonly dialogOpen: _angular_core.WritableSignal<boolean>;
    from: string;
    to: string;
    reason: CashWithdrawalReason | "";
    dateError: _angular_core.WritableSignal<boolean>;
    readonly form: _angular_forms.FormGroup<{
        amount: _angular_forms.FormControl<number>;
        date: _angular_forms.FormControl<string>;
        reason: _angular_forms.FormControl<"other" | "operating_expense" | "supplier_payment" | "salary_advance" | "owner_withdrawal" | "petty_cash">;
        beneficiary: _angular_forms.FormControl<string>;
        method: _angular_forms.FormControl<"nequi" | "transfer" | "cash" | "card" | "daviplata">;
        reference: _angular_forms.FormControl<string>;
        notes: _angular_forms.FormControl<string>;
    }>;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    openForm(): void;
    save(): void;
    cancel(withdrawal: CashWithdrawal): Promise<void>;
    formatMoney(value: number): string;
    reasonLabel(reason: string): string;
    methodLabel(method: string): string;
    private validRange;
    private today;
    private monthStart;
    private dateString;
    static ɵfac: _angular_core.ɵɵFactoryDeclaration<CashWithdrawalsPageComponent, never>;
    static ɵcmp: _angular_core.ɵɵComponentDeclaration<CashWithdrawalsPageComponent, "app-foundation-cash-withdrawals", never, {}, {}, never, never, true, never>;
}

/** Ruta relativa para montar los retiros de caja en cualquier producto. */
declare const foundationCashWithdrawalsRoutes: Routes;

export { ApiService, ApplicationShellComponent, AuthStore, BARCODE_CAMERA_FORMATS, BARCODE_SENSITIVITIES, BackendEndpointService, BackendStatusTagComponent, BarcodeCameraBarComponent, BarcodeCameraService, BarcodeConfigDialogComponent, BarcodeConfigService, BarcodeDiscoveryBannerComponent, BarcodeDispatcherService, BarcodeOverlaysComponent, BarcodeScanToolsComponent, BarcodeScannerService, BarcodeStatusComponent, BarcodeToolsService, BillingService, BusinessProfileSectionComponent, CANCEL_REASONS, CASH_WITHDRAWAL_METHODS, CASH_WITHDRAWAL_REASONS, CancelOrderDialogComponent, CashWithdrawalsPageComponent, CashWithdrawalsService, ConfirmDialogComponent, ConfirmService, ContactsOverviewPageComponent, ContactsPageComponent, ContactsService, ContentLoaderComponent, CustomersPageComponent, DEFAULT_PAGE_SIZE, EMPTY_SCAN, EmployeeLoginComponent, EndpointBalancer, FAILOVER_ATTEMPTED, FOUNDATION_CONFIG, FOUNDATION_PRODUCT_PRESETS, FeedbackComponent, FeedbackInboxComponent, LegalConsentCardComponent, LegalDocumentComponent, LegalService, LimitsService, LoadingBarComponent, LoadingService, LoginComponent, NEMKIT_PRIMARY_PALETTES, NotificationService, PASSWORD_MAX_LENGTH, PASSWORD_MIN_LENGTH, PROBES_TO_RETURN, PaginationComponent, PlanLimitBannerComponent, PlatformSecurityService, PlatformService, ProfileComponent, PushActivationBannerComponent, PushClientError, PushClientService, PushDeviceSessionService, PushInboxService, PushNotificationDetailDialogComponent, PushNotificationsBellComponent, PushNotificationsCardComponent, PushService, RegisterComponent, RoleHomeService, SILENT_AUTH_CONTEXT, SKIP_AUTH, SKIP_ERROR_TOAST, SKIP_LOADING, SecurityAuditComponent, SecurityBlockedEmailsComponent, SecurityBlockedIpsComponent, SecurityCountriesComponent, SecurityExceptionsComponent, SecuritySummaryComponent, SessionRestoreService, SuperadminCompaniesComponent, SuperadminCompanyDetailComponent, SuperadminDashboardComponent, SuperadminEmployeesComponent, SuperadminPaymentsComponent, SuperadminPushComponent, SuperadminSecurityComponent, SuperadminShellComponent, SuperadminUserDetailComponent, SuperadminUsersComponent, SuppliersPageComponent, ToastComponent, TurnstileWidgetComponent, VerifyEmailComponent, authGuard, authInterceptor, cancelReasonLabel, createFoundationAuthRoutes, createFoundationLegalRoutes, createNemkitPreset, detectDeviceLabel, detectPushPlatform, errorInterceptor, failoverInterceptor, formatCurrency, formatDuration, formatDurationShort, formatLegalDate, foundationAuthRoutes, foundationCashWithdrawalsRoutes, foundationContactsRoutes, foundationFeedbackRoutes, foundationLegalRoutes, foundationProfileRoutes, homeForRoles, loadingInterceptor, nextScan, passwordStrength, platformRoutes, primaryRole, primengSpanish, provideFoundationHttp, provideFoundationLocale, provideFoundationWeb, provideNemkitPrimeNG, roleGuard, rootRedirectGuard, shouldRetryOnOtherNode, superadminGuard, validatePassword };
export type { ApiEndpointConfig, ApiRequestOptions, ApiResponse, AppNavItem, AttemptBlockInput, AttemptStats, AuditEventType, BalancerOptions, BarcodeConfig, BarcodeScan, BarcodeScanHandler, BarcodeScanSource, BarcodeScannerState, BarcodeSensitivity, BarcodeTerminator, BlockStatus, BlockedEmail, BlockedEmailKind, BlockedEntryInput, BlockedIp, BlockedIpKind, BulkBlockResult, BusinessProfileChanges, CameraStop, CancelOrderResult, CancelReason, CashWithdrawal, CashWithdrawalFilters, CashWithdrawalMethod, CashWithdrawalPayload, CashWithdrawalReason, CashWithdrawalSummary, CompanyInfo, ConfirmOptions, Contact, ContactInput, ContactKind, ContactStatus, CountryBulkResult, CountryCatalogItem, CountryInput, CountryRule, EndpointProbe, EndpointSnapshot, EndpointStatus, ExceptionInput, ExceptionKind, FoundationAuthPageCopy, FoundationAuthRouteOptions, FoundationConfig, FoundationProductId, FoundationProductInput, FoundationProductPreset, FoundationRegisterCopy, FoundationRuntimeConfig, FoundationSecurityConfig, FoundationWebOptions, LegalConsent, LegalConsentEntry, LegalDocument, LegalDocumentSummary, LegalDocumentType, LegalDocumentsResponse, LegalSection, LegalVersions, LimitKey, LimitPeriod, LimitStatus, LimitUsage, NemkitAccent, Notification, PaginatedResponse, PaginationMeta, PasswordContext, PasswordStrength, PasswordStrengthLabel, PasswordStrengthScore, PaymentInstructions, PaymentQuery, PaymentRecord, PaymentStatus, PlanCatalogEntry, PlanInfo, PlatformCompany, PlatformCompanyDetail, PlatformEmployee, PlatformEmployeeRoleSummary, PlatformOverview, PlatformUser, ProbeClassification, ProbeResult, PushAccountType, PushCampaign, PushCampaignDetail, PushClientErrorCode, PushConfig, PushDelivery, PushDeliveryStatus, PushDevice, PushDeviceListResponse, PushDeviceStatus, PushHeartbeatResponse, PushInboxItem, PushInboxResponse, PushMarkReadResponse, PushMineResponse, PushPlatform, PushRegisterResponse, PushRegistrationPayload, PushSendPayload, PushSendResponse, PushSummary, RegistrationDecision, ReviewStatus, ScanRequest, SecurityAudit, SecurityException, SecuritySummary, SessionType };
