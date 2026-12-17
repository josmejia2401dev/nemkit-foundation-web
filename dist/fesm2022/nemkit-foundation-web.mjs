import * as i0 from '@angular/core';
import { InjectionToken, makeEnvironmentProviders, signal, computed, Injectable, inject, DestroyRef, provideAppInitializer, LOCALE_ID, DOCUMENT, input, output, ViewChild, ChangeDetectionStrategy, Component, viewChild, EventEmitter, HostListener, Output, Input, effect, ElementRef } from '@angular/core';
import { HttpClient, HttpParams, HttpContextToken, HttpContext, HttpErrorResponse, provideHttpClient, withInterceptors } from '@angular/common/http';
import { definePreset } from '@primeuix/themes';
import { providePrimeNG } from 'primeng/config';
import Aura from '@primeuix/themes/aura';
import { timer, filter, exhaustMap, from, map, BehaviorSubject, throwError, take, switchMap, catchError, timeout, finalize, of, tap, Subject, firstValueFrom } from 'rxjs';
import { takeUntilDestroyed, toSignal } from '@angular/core/rxjs-interop';
import { Router, RouterLink, ActivatedRoute, NavigationEnd, RouterOutlet, RouterLinkActive, RouteConfigLoadStart, RouteConfigLoadEnd, NavigationCancel, NavigationError } from '@angular/router';
import * as i1 from '@angular/forms';
import { FormsModule, NonNullableFormBuilder, Validators, ReactiveFormsModule } from '@angular/forms';
import * as i2 from 'primeng/button';
import { ButtonModule } from 'primeng/button';
import * as i3 from 'primeng/inputtext';
import { InputTextModule } from 'primeng/inputtext';
import * as i4 from 'primeng/password';
import { PasswordModule } from 'primeng/password';
import * as i5 from 'primeng/message';
import { MessageModule } from 'primeng/message';
import * as i1$2 from '@angular/common';
import { Location, DatePipe, CommonModule } from '@angular/common';
import * as i1$1 from 'primeng/tag';
import { TagModule } from 'primeng/tag';
import * as i2$1 from 'primeng/tooltip';
import { TooltipModule } from 'primeng/tooltip';
import * as i1$3 from 'primeng/dialog';
import { DialogModule } from 'primeng/dialog';

const FOUNDATION_CONFIG = new InjectionToken("FOUNDATION_CONFIG");
const INVENTORY_LOGIN = {
    kicker: "ORDEN PARA CRECER",
    titleLead: "Tu inventario,",
    titleAccent: "en su mejor momento.",
    description: "Una forma más clara de cuidar cada producto, cada movimiento y cada decisión.",
    highlightLabel: "PRODUCTOS ACTIVOS",
    highlightValue: "Todo bajo control",
    footer: "MENOS DUDAS. MÁS VISIBILIDAD.",
    lead: "Acceso para administradores y propietarios del negocio.",
    cta: "Entrar a mi inventario",
    legal: "Un espacio tranquilo para llevar mejor tus cuentas.",
};
const RESTAURANT_LOGIN = {
    ...INVENTORY_LOGIN,
    titleLead: "Tu restaurante,",
    cta: "Entrar a mi restaurante",
    highlightLabel: "SERVICIO EN MARCHA",
};
const NOTIFY_LOGIN = {
    kicker: "COMUNICACIÓN SIN FRICCIÓN",
    titleLead: "Cada mensaje,",
    titleAccent: "directo a su bandeja.",
    description: "Email desde una sola API. Con historial, métricas y trazabilidad de cada entrega.",
    highlightLabel: "ENTREGAS EXITOSAS",
    highlightValue: "Todo bajo control",
    footer: "MENOS RUIDO. MÁS ALCANCE.",
    lead: "Acceso para administradores de la cuenta.",
    cta: "Entrar a mi panel",
    legal: "Comunicación confiable para tu plataforma.",
};
const INVENTORY_REGISTER = {
    kicker: "UN NUEVO COMIENZO",
    titleLead: "Más orden.",
    titleAccent: "Más espacio para crecer.",
    description: "Empieza hoy a entender tu inventario de un vistazo y tomar decisiones con calma.",
    highlightLabel: "UNA VISTA COMPLETA",
    highlightValue: "Todo conectado",
    footer: "TU NEGOCIO MERECE CLARIDAD.",
    lead: "Prepara tu espacio y lleva tu inventario con claridad.",
    cta: "Crear mi espacio",
    legal: "Al continuar, tu información queda protegida en tu espacio.",
    companyLabel: "Nombre de tu empresa",
    companyPlaceholder: "Mi negocio",
};
const RESTAURANT_REGISTER = {
    ...INVENTORY_REGISTER,
    description: "Empieza hoy a ordenar mesas, cocina y pedidos y tomar decisiones con calma.",
    lead: "Prepara tu espacio y lleva tu restaurante con claridad.",
};
const NOTIFY_REGISTER = {
    kicker: "UN NUEVO COMIENZO",
    titleLead: "Más alcance.",
    titleAccent: "Menos fricción.",
    description: "Crea tu cuenta y envía correos con una API simple en minutos.",
    highlightLabel: "UNA API COMPLETA",
    highlightValue: "Todo conectado",
    footer: "TUS MENSAJES MERECEN LLEGAR.",
    lead: "Crea tu cuenta y empieza a enviar en minutos.",
    cta: "Crear mi espacio",
    legal: "Al continuar, tu información queda protegida en tu espacio.",
    companyLabel: "Nombre de tu cuenta",
    companyPlaceholder: "Mi cuenta",
};
const FOUNDATION_PRODUCT_PRESETS = {
    inventory: {
        id: "inventory",
        name: "Nemkit Inventory",
        brandLabel: "INVENTARIO",
        brandMark: "/icons/inventory-mark.svg",
        accent: "green",
        businessType: "retail",
        supportsEmailVerification: true,
        supportsEmployeeLogin: true,
        roleHome: {
            SUPERADMIN: "/superadmin",
            ADMIN: "/admin",
            CASHIER: "/cashier",
            SELLER: "/seller",
            COURIER: "/courier",
        },
        rolePriority: ["SUPERADMIN", "ADMIN", "CASHIER", "SELLER", "COURIER"],
        roleLabels: {
            SUPERADMIN: "Superadministrador",
            ADMIN: "Administrador",
            CASHIER: "Cajero",
            SELLER: "Vendedor",
            COURIER: "Domiciliario",
        },
        copy: { login: INVENTORY_LOGIN, register: INVENTORY_REGISTER },
    },
    restaurant: {
        id: "restaurant",
        name: "Nemkit Restaurant",
        brandLabel: "RESTAURANTE",
        brandMark: "/icons/inventory-mark.svg",
        accent: "amber",
        businessType: "restaurant",
        supportsEmailVerification: true,
        supportsEmployeeLogin: true,
        roleHome: {
            SUPERADMIN: "/superadmin",
            ADMIN: "/admin",
            CASHIER: "/cashier",
            SELLER: "/seller",
            COURIER: "/courier",
            WAITER: "/waiter",
            COOK: "/cook",
            WAREHOUSE: "/warehouse",
        },
        rolePriority: [
            "SUPERADMIN",
            "ADMIN",
            "CASHIER",
            "SELLER",
            "COURIER",
            "WAITER",
            "COOK",
            "WAREHOUSE",
        ],
        roleLabels: {
            SUPERADMIN: "Superadministrador",
            ADMIN: "Administrador",
            CASHIER: "Cajero",
            SELLER: "Vendedor",
            COURIER: "Domiciliario",
            WAITER: "Mesero",
            COOK: "Cocinero",
            WAREHOUSE: "Bodeguero",
        },
        copy: { login: RESTAURANT_LOGIN, register: RESTAURANT_REGISTER },
    },
    notify: {
        id: "notify",
        name: "Nemkit Notify",
        brandLabel: "NOTIFICACIONES",
        brandMark: "/icons/notify-mark.svg",
        accent: "blue",
        supportsEmailVerification: false,
        supportsEmployeeLogin: false,
        roleHome: {
            SUPERADMIN: "/superadmin",
            COMPANY: "/company",
            ADMIN: "/company",
            USER: "/company",
        },
        rolePriority: ["SUPERADMIN", "ADMIN", "COMPANY", "USER"],
        roleLabels: {
            SUPERADMIN: "Superadministrador",
            ADMIN: "Administrador",
            COMPANY: "Empresa",
            USER: "Usuario",
        },
        copy: { login: NOTIFY_LOGIN, register: NOTIFY_REGISTER },
    },
};
function mergeProduct(input) {
    const preset = FOUNDATION_PRODUCT_PRESETS[input.id];
    return {
        ...preset,
        ...input,
        copy: {
            login: { ...preset.copy.login, ...input.copy?.login },
            register: { ...preset.copy.register, ...input.copy?.register },
        },
    };
}
/** Configura el foundation compartido de un producto. */
function provideFoundationWeb(options) {
    const config = {
        product: mergeProduct(options.product),
        runtime: options.runtime,
        security: {
            turnstileSiteKey: options.security?.turnstileSiteKey?.trim() ?? "",
            turnstileAction: options.security?.turnstileAction?.trim() || "register",
        },
    };
    return makeEnvironmentProviders([
        { provide: FOUNDATION_CONFIG, useValue: config },
    ]);
}

const TOKEN_KEY = "deploy_access_token";
const REFRESH_KEY = "deploy_refresh_token";
const USER_KEY = "deploy_user";
const COMPANY_KEY = "deploy_company";
const SESSION_TYPE_KEY = "deploy_session_type";
class AuthStore {
    userSignal = signal(this.load(USER_KEY), ...(ngDevMode ? [{ debugName: "userSignal" }] : /* istanbul ignore next */ []));
    companySignal = signal(this.load(COMPANY_KEY), ...(ngDevMode ? [{ debugName: "companySignal" }] : /* istanbul ignore next */ []));
    tokenSignal = signal(localStorage.getItem(TOKEN_KEY), ...(ngDevMode ? [{ debugName: "tokenSignal" }] : /* istanbul ignore next */ []));
    refreshSignal = signal(localStorage.getItem(REFRESH_KEY), ...(ngDevMode ? [{ debugName: "refreshSignal" }] : /* istanbul ignore next */ []));
    sessionTypeSignal = signal(localStorage.getItem(SESSION_TYPE_KEY) || "company", ...(ngDevMode ? [{ debugName: "sessionTypeSignal" }] : /* istanbul ignore next */ []));
    user = this.userSignal.asReadonly();
    company = this.companySignal.asReadonly();
    accessToken = this.tokenSignal.asReadonly();
    refreshToken = this.refreshSignal.asReadonly();
    sessionType = this.sessionTypeSignal.asReadonly();
    isLoggedIn = computed(() => !!this.tokenSignal(), ...(ngDevMode ? [{ debugName: "isLoggedIn" }] : /* istanbul ignore next */ []));
    setSession(user, access, refresh, company, sessionType = "company") {
        this.userSignal.set(user);
        this.tokenSignal.set(access);
        this.refreshSignal.set(refresh);
        this.sessionTypeSignal.set(sessionType);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
        localStorage.setItem(TOKEN_KEY, access);
        localStorage.setItem(REFRESH_KEY, refresh);
        localStorage.setItem(SESSION_TYPE_KEY, sessionType);
        if (company) {
            this.companySignal.set(company);
            localStorage.setItem(COMPANY_KEY, JSON.stringify(company));
        }
    }
    updateTokens(access, refresh) {
        this.tokenSignal.set(access);
        this.refreshSignal.set(refresh);
        localStorage.setItem(TOKEN_KEY, access);
        localStorage.setItem(REFRESH_KEY, refresh);
    }
    updateUser(user) {
        this.userSignal.set(user);
        localStorage.setItem(USER_KEY, JSON.stringify(user));
    }
    updateCompany(company) {
        this.companySignal.set(company);
        localStorage.setItem(COMPANY_KEY, JSON.stringify(company));
    }
    clear() {
        this.userSignal.set(null);
        this.companySignal.set(null);
        this.tokenSignal.set(null);
        this.refreshSignal.set(null);
        this.sessionTypeSignal.set("company");
        localStorage.removeItem(USER_KEY);
        localStorage.removeItem(COMPANY_KEY);
        localStorage.removeItem(TOKEN_KEY);
        localStorage.removeItem(REFRESH_KEY);
        localStorage.removeItem(SESSION_TYPE_KEY);
    }
    /** Ruta de login a la que volver según el tipo de sesión. */
    loginPath() {
        return this.sessionTypeSignal() === "employee" ? "/employee/login" : "/login";
    }
    isTokenExpiringSoon(thresholdMs) {
        const token = this.tokenSignal();
        if (!token)
            return true;
        try {
            const payload = JSON.parse(atob(token.split(".")[1]));
            return payload.exp * 1000 - Date.now() < thresholdMs;
        }
        catch {
            return true;
        }
    }
    load(key) {
        const raw = localStorage.getItem(key);
        return raw ? JSON.parse(raw) : null;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: AuthStore, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: AuthStore, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: AuthStore, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

/**
 * Política de selección de nodo (primario de casa vs respaldo de Render).
 *
 * Sin dependencias de Angular ni de `fetch`: aquí vive solo la máquina de
 * estados, de modo que el comportamiento se pueda validar de forma aislada y
 * el servicio Angular quede como un adaptador reactivo.
 */
/** Probes sanos consecutivos del primario antes de volver desde el respaldo. */
const PROBES_TO_RETURN = 2;
const RETRYABLE_METHODS = new Set(['GET', 'HEAD']);
/** Fallos de red o de proxy; un 5xx con el sobre de la API no es del nodo. */
const RETRYABLE_STATUSES = new Set([0, 502, 503, 504]);
/**
 * Decide si un request se puede reintentar contra el otro nodo. Las escrituras
 * nunca se reintentan (un POST duplicado es peor que un error visible).
 */
function shouldRetryOnOtherNode(method, status, body) {
    if (!RETRYABLE_METHODS.has(method.toUpperCase()))
        return false;
    if (!RETRYABLE_STATUSES.has(status))
        return false;
    // 503 emitido por la propia API (Mongo no listo): el otro nodo comparte Atlas.
    if (status === 503 && typeof body === 'object' && body !== null && 'success' in body) {
        return false;
    }
    return true;
}
class EndpointBalancer {
    #endpoints;
    #probe;
    #options;
    #activeIndex = 0;
    #status = 'checking';
    #failovers = 0;
    #lastCheckedAt = null;
    #nodeName = null;
    #primaryStreak = 0;
    #wake = null;
    constructor(endpoints, probe, options) {
        this.#endpoints = [...endpoints].sort((a, b) => a.priority - b.priority);
        if (this.#endpoints.length === 0) {
            throw new Error('EndpointBalancer requiere al menos un endpoint');
        }
        this.#probe = probe;
        this.#options = options;
    }
    get endpoints() {
        return this.#endpoints;
    }
    get current() {
        return this.#endpoints[this.#activeIndex];
    }
    get status() {
        return this.#status;
    }
    /** Base de la API contra la que se construyen las peticiones nuevas. */
    get apiUrl() {
        return this.current.baseUrl;
    }
    /**
     * Devuelve la base conocida que encabeza la URL de una petición, para poder
     * reescribirla al nodo alterno sin tocar peticiones ajenas a la API.
     */
    resolveBase(url) {
        const matches = this.#endpoints
            .map((endpoint) => endpoint.baseUrl)
            .filter((baseUrl) => url.startsWith(baseUrl))
            .sort((a, b) => b.length - a.length);
        return matches[0] ?? null;
    }
    snapshot() {
        return {
            activeName: this.current.name,
            activeBaseUrl: this.current.baseUrl,
            isFallback: this.#activeIndex > 0,
            nodeName: this.#nodeName,
            status: this.#status,
            failovers: this.#failovers,
            lastCheckedAt: this.#lastCheckedAt,
        };
    }
    /**
     * Arranque: prueba el primario con corte corto. Si no responde, empieza a
     * operar contra el respaldo y lo despierta en segundo plano para no bloquear
     * el bootstrap de la aplicación durante el cold start.
     */
    async initialize() {
        const primary = this.#endpoints[0];
        if (this.#endpoints.length === 1) {
            const result = await this.#probe(primary, this.#options.probeTimeoutMs);
            this.#lastCheckedAt = Date.now();
            this.#nodeName = result.nodeName;
            this.#status = result.ok ? 'online' : 'offline';
            this.#emit();
            return;
        }
        const result = await this.#probe(primary, this.#options.probeTimeoutMs);
        this.#lastCheckedAt = Date.now();
        this.#nodeName = result.ok ? result.nodeName : null;
        if (result.ok) {
            this.#activeIndex = 0;
            this.#status = 'online';
            this.#primaryStreak = 0;
            this.#emit();
            return;
        }
        // El primario responde pero su base de datos no: cambiar de nodo no ayuda.
        if (result.classification === 'data-unavailable') {
            this.#activeIndex = 0;
            this.#status = 'offline';
            this.#emit();
            return;
        }
        this.#moveToFallback();
    }
    /**
     * Una petición falló por red/proxy. Devuelve `true` si el nodo activo cambió.
     * Con el respaldo activo se prueba el primario de inmediato: un fallo real de
     * request es evidencia más fuerte que el anti-flapping del recheck periódico.
     */
    async handleFailure() {
        if (this.#endpoints.length === 1) {
            this.#status = 'offline';
            this.#lastCheckedAt = Date.now();
            this.#emit();
            return false;
        }
        if (this.#activeIndex === 0) {
            this.#moveToFallback();
            return true;
        }
        // El nodo activo (respaldo) acaba de fallar un request real y el primario
        // tampoco responde: no hay a dónde ir.
        const returned = await this.#probePrimaryForReturn({ force: true });
        if (!returned) {
            this.#status = 'offline';
            this.#emit();
        }
        return returned;
    }
    /**
     * Recheck periódico mientras se opera con el respaldo. Vuelve al primario
     * solo tras `PROBES_TO_RETURN` probes sanos consecutivos (anti-flapping).
     */
    async recheckPrimary() {
        if (this.#endpoints.length < 2 || this.#activeIndex === 0) {
            this.#primaryStreak = 0;
            return false;
        }
        return this.#probePrimaryForReturn({ force: false });
    }
    #moveToFallback() {
        this.#activeIndex = 1;
        this.#failovers += 1;
        this.#status = 'waking';
        this.#lastCheckedAt = Date.now();
        this.#nodeName = null;
        this.#primaryStreak = 0;
        this.#emit();
        void this.#wakeFallback();
    }
    async #probePrimaryForReturn({ force }) {
        const result = await this.#probe(this.#endpoints[0], this.#options.probeTimeoutMs);
        this.#lastCheckedAt = Date.now();
        if (!result.ok) {
            this.#primaryStreak = 0;
            this.#emit();
            return false;
        }
        this.#primaryStreak += 1;
        if (!force && this.#primaryStreak < PROBES_TO_RETURN) {
            this.#emit();
            return false;
        }
        this.#activeIndex = 0;
        this.#primaryStreak = 0;
        this.#status = 'online';
        this.#nodeName = result.nodeName;
        this.#emit();
        return true;
    }
    /** Despierta el respaldo sin bloquear; publica el resultado cuando llega. */
    #wakeFallback() {
        if (this.#wake)
            return this.#wake;
        const fallback = this.#endpoints[1];
        this.#wake = this.#probe(fallback, this.#options.coldStartTimeoutMs)
            .then((result) => {
            if (this.#activeIndex !== 1 || this.#status !== 'waking')
                return;
            this.#status = result.ok ? 'online' : 'offline';
            this.#nodeName = result.ok ? result.nodeName : null;
            this.#lastCheckedAt = Date.now();
            this.#emit();
        })
            .finally(() => {
            this.#wake = null;
        });
        return this.#wake;
    }
    #emit() {
        this.#options.onChange?.(this.snapshot());
    }
}

/**
 * Probe de disponibilidad real contra `/ready`.
 *
 * Usa `fetch` + `AbortController` a propósito: no pasa por interceptores, ni
 * por el spinner, ni por los toasts, y permite un timeout real por nodo. Al ser
 * un GET simple con `Accept: application/json` no dispara preflight CORS.
 */
async function probeEndpoint(endpoint, timeoutMs) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    try {
        const response = await fetch(endpoint.readyUrl, {
            method: 'GET',
            cache: 'no-store',
            credentials: 'omit',
            signal: controller.signal,
            headers: { Accept: 'application/json' },
        });
        const body = (await readJson(response));
        const nodeName = typeof body?.node === 'string' ? body.node : null;
        if (response.ok) {
            const reported = typeof body?.status === 'string' ? body.status : null;
            if (reported !== null && reported !== 'ready' && reported !== 'ok') {
                return { ok: false, classification: 'error', nodeName };
            }
            return { ok: true, classification: 'ready', nodeName };
        }
        // 503 emitido por la API porque su Mongo no está listo. Ambos nodos
        // comparten Atlas: cambiar de nodo no resuelve nada y no debe provocar failover.
        if (response.status === 503 && body?.probes?.mongo?.ok === false) {
            return { ok: false, classification: 'data-unavailable', nodeName };
        }
        return { ok: false, classification: 'unreachable', nodeName };
    }
    catch {
        // Red caída, DNS, TLS, timeout del AbortController o CORS mal configurado.
        return { ok: false, classification: 'unreachable', nodeName: null };
    }
    finally {
        clearTimeout(timer);
    }
}
async function readJson(response) {
    try {
        return await response.json();
    }
    catch {
        // Proxies y páginas de error devuelven HTML: no es un nodo listo.
        return null;
    }
}

/**
 * Adaptador Angular del balanceador: expone el nodo activo como signals y
 * entrega `apiUrl` como getter para que cada request se construya contra el
 * nodo vigente en ese instante. Un cambio de nodo nunca afecta al request que
 * ya está en vuelo.
 */
class BackendEndpointService {
    destroyRef = inject(DestroyRef);
    config = inject(FOUNDATION_CONFIG);
    status = signal('checking', ...(ngDevMode ? [{ debugName: "status" }] : /* istanbul ignore next */ []));
    activeName = signal('', ...(ngDevMode ? [{ debugName: "activeName" }] : /* istanbul ignore next */ []));
    isFallback = signal(false, ...(ngDevMode ? [{ debugName: "isFallback" }] : /* istanbul ignore next */ []));
    nodeName = signal(null, ...(ngDevMode ? [{ debugName: "nodeName" }] : /* istanbul ignore next */ []));
    failovers = signal(0, ...(ngDevMode ? [{ debugName: "failovers" }] : /* istanbul ignore next */ []));
    lastCheckedAt = signal(null, ...(ngDevMode ? [{ debugName: "lastCheckedAt" }] : /* istanbul ignore next */ []));
    balancer = new EndpointBalancer(this.config.runtime.endpoints, probeEndpoint, {
        probeTimeoutMs: this.config.runtime.probeTimeoutMs,
        coldStartTimeoutMs: this.config.runtime.coldStartTimeoutMs,
        onChange: (snapshot) => this.apply(snapshot),
    });
    constructor() {
        this.apply(this.balancer.snapshot());
    }
    /** URL base vigente; se lee en cada request. */
    get apiUrl() {
        return this.balancer.apiUrl;
    }
    /** Base conocida que encabeza una URL, o `null` si no pertenece a la API. */
    resolveBase(url) {
        return this.balancer.resolveBase(url);
    }
    async initialize() {
        await this.balancer.initialize();
        this.watchPrimary();
    }
    /**
     * Reacciona a un fallo de red/proxy. Devuelve la base contra la que se puede
     * reintentar una vez, o `null` si no hubo cambio de nodo.
     */
    async failover(failedBaseUrl) {
        // Otro request ya movió el nodo: reintentar contra el actual es seguro.
        if (this.balancer.apiUrl !== failedBaseUrl)
            return this.balancer.apiUrl;
        await this.balancer.handleFailure();
        const nextBaseUrl = this.balancer.apiUrl;
        return nextBaseUrl === failedBaseUrl ? null : nextBaseUrl;
    }
    /** Revisa el primario mientras se opera con el respaldo. Idempotente. */
    watchPrimary() {
        if (this.balancer.endpoints.length < 2)
            return;
        timer(this.config.runtime.primaryRecheckMs, this.config.runtime.primaryRecheckMs)
            .pipe(filter(() => this.isFallback()), exhaustMap(() => from(this.balancer.recheckPrimary())), takeUntilDestroyed(this.destroyRef))
            .subscribe();
    }
    apply(snapshot) {
        this.status.set(snapshot.status);
        this.activeName.set(snapshot.activeName);
        this.isFallback.set(snapshot.isFallback);
        this.nodeName.set(snapshot.nodeName);
        this.failovers.set(snapshot.failovers);
        this.lastCheckedAt.set(snapshot.lastCheckedAt);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BackendEndpointService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BackendEndpointService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BackendEndpointService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }], ctorParameters: () => [] });

class ApiService {
    http = inject(HttpClient);
    endpoint = inject(BackendEndpointService);
    /** Getter: cada request se construye contra el nodo activo del balanceador. */
    get base() {
        return this.endpoint.apiUrl;
    }
    get(path, params) {
        return this.http.get(`${this.base}${path}`, { params: this.toParams(params) });
    }
    list(path, params) {
        return this.http.get(`${this.base}${path}`, { params: this.toParams(params) }).pipe(
        // El backend entrega la paginación en `metadata.pagination`; las pantallas
        // del foundation la consumen en la raíz. Se normaliza una sola vez aquí.
        map((response) => ({
            ...response,
            pagination: response.pagination
                ?? response.metadata?.pagination
                ?? { page: 1, limit: response.data?.length ?? 0, total: response.data?.length ?? 0, totalPages: 1 },
        })));
    }
    post(path, body, context) {
        return this.http.post(`${this.base}${path}`, body, { context });
    }
    put(path, body, context) {
        return this.http.put(`${this.base}${path}`, body, { context });
    }
    patch(path, body, context) {
        return this.http.patch(`${this.base}${path}`, body, { context });
    }
    delete(path, context) {
        return this.http.delete(`${this.base}${path}`, { context });
    }
    toParams(params) {
        let p = new HttpParams();
        if (!params)
            return p;
        for (const [k, v] of Object.entries(params)) {
            if (v !== undefined && v !== null && v !== '')
                p = p.set(k, String(v));
        }
        return p;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ApiService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ApiService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ApiService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

const SKIP_AUTH = new HttpContextToken(() => false);
const SKIP_LOADING = new HttpContextToken(() => false);
const SKIP_ERROR_TOAST = new HttpContextToken(() => false);
/** Evita reintentos en bucle: el reintento por failover ocurre una sola vez. */
const FAILOVER_ATTEMPTED = new HttpContextToken(() => false);
/** Silencia el toast global en pantallas que muestran el error inline. */
const SILENT_AUTH_CONTEXT = new HttpContext().set(SKIP_ERROR_TOAST, true);

const PUBLIC_PATHS = [
    "/foundation/auth/users/login",
    "/foundation/auth/users/register",
    "/foundation/auth/users/refresh",
    "/foundation/auth/users/forgot-password",
    "/foundation/auth/users/reset-password",
    "/foundation/auth/users/verify-email",
    "/foundation/auth/users/resend-verification",
    "/foundation/auth/employees/login",
    "/foundation/auth/employees/refresh",
    "/foundation/auth/employees/forgot-password",
    "/foundation/auth/employees/reset-password",
    // El contenido legal viaja en el frontend; el endpoint sigue público para
    // clientes API y no debe expulsar a /login si alguien lo consulta.
    "/foundation/legal/documents",
];
let isRefreshing = false;
const refreshSubject = new BehaviorSubject(null);
const authInterceptor = (req, next) => {
    const store = inject(AuthStore);
    const api = inject(ApiService);
    const router = inject(Router);
    const config = inject(FOUNDATION_CONFIG);
    if (req.context.get(SKIP_AUTH) ||
        PUBLIC_PATHS.some((p) => req.url.includes(p)))
        return next(req);
    const token = store.accessToken();
    if (!token) {
        const loginPath = store.loginPath();
        store.clear();
        router.navigateByUrl(loginPath);
        return throwError(() => new Error("No token"));
    }
    // Si ya hay un refresh en curso, esperar
    if (isRefreshing) {
        return refreshSubject.pipe(filter((t) => t !== null), take(1), switchMap((freshToken) => next(addToken(req, freshToken))));
    }
    // Refresh proactivo si el token está por expirar
    if (store.isTokenExpiringSoon(config.runtime.tokenRefreshThresholdMs)) {
        return doRefresh(req, next, api, store, router);
    }
    // Token válido
    return next(addToken(req, token)).pipe(catchError((err) => {
        if (err.status === 401) {
            if (isRefreshing) {
                return refreshSubject.pipe(filter((t) => t !== null), take(1), switchMap((freshToken) => next(addToken(req, freshToken))));
            }
            return doRefresh(req, next, api, store, router);
        }
        return throwError(() => err);
    }));
};
function doRefresh(req, next, api, store, router) {
    isRefreshing = true;
    refreshSubject.next(null);
    // El empleado refresca contra su propio endpoint.
    const refreshUrl = store.sessionType() === "employee"
        ? "/foundation/auth/employees/refresh"
        : "/foundation/auth/users/refresh";
    return api
        .post(refreshUrl, { refreshToken: store.refreshToken() })
        .pipe(switchMap((res) => {
        isRefreshing = false;
        const freshToken = res.data.accessToken;
        store.updateTokens(res.data.accessToken, res.data.refreshToken);
        refreshSubject.next(freshToken);
        return next(addToken(req, freshToken));
    }), catchError((err) => {
        isRefreshing = false;
        refreshSubject.next(null);
        const loginPath = store.loginPath();
        store.clear();
        router.navigateByUrl(loginPath);
        return throwError(() => err);
    }));
}
function addToken(req, token) {
    return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
}

let counter = 0;
class NotificationService {
    notifications = signal([], ...(ngDevMode ? [{ debugName: "notifications" }] : /* istanbul ignore next */ []));
    success(summary, detail) { this.add('success', summary, detail); }
    info(summary, detail) { this.add('info', summary, detail); }
    warn(summary, detail) { this.add('warn', summary, detail); }
    error(summary, detail) { this.add('error', summary, detail); }
    remove(id) {
        this.notifications.update(list => list.filter(n => n.id !== id));
    }
    add(severity, summary, detail) {
        const id = ++counter;
        const life = severity === 'error' ? 5000 : 3000;
        this.notifications.update(list => [...list, { id, severity, summary, detail, life }]);
        setTimeout(() => this.remove(id), life);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: NotificationService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: NotificationService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: NotificationService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

/**
 * Interceptor que muestra toast automáticamente en errores HTTP.
 * No intercepta 401 (eso lo maneja auth.interceptor).
 */
const errorInterceptor = (req, next) => {
    const notifications = inject(NotificationService);
    if (req.context.get(SKIP_ERROR_TOAST))
        return next(req);
    return next(req).pipe(catchError((err) => {
        if (err.status === 401)
            return throwError(() => err);
        let message = err.error?.message ?? err.statusText ?? "Ocurrió un error";
        // Si es un Validation Error, mostrar los mensajes de campo específicos.
        const fieldErrors = err.error?.errors;
        if (Array.isArray(fieldErrors) && fieldErrors.length) {
            message = fieldErrors.map((e) => e.message ?? e.field).join(" · ");
        }
        // Throttle: no repetir el mismo error para la misma URL en 3s
        const key = `${err.status}:${req.url}`;
        if (!recentErrors.has(key)) {
            recentErrors.add(key);
            setTimeout(() => recentErrors.delete(key), 3000);
            if (err.status === 0) {
                notifications.error("Error de conexión", "No pudimos conectar con el servidor");
            }
            else if (err.status === 400 || err.status === 422) {
                notifications.warn("Revisa los datos", message);
            }
            else if (err.status === 403) {
                notifications.error("Acceso denegado", message);
            }
            else if (err.status === 404) {
                notifications.warn("No encontrado", message);
            }
            else if (err.status === 409) {
                // El backend marca los 409 de cuota con `PLAN_LIMIT_REACHED`: mostrar
                // el título correcto sin depender del texto del mensaje.
                const title = err.error?.code === "PLAN_LIMIT_REACHED"
                    ? "Límite del plan alcanzado"
                    : "No se pudo completar";
                notifications.warn(title, message);
            }
            else if (err.status === 429) {
                notifications.warn("Demasiadas solicitudes", message);
            }
            else if (err.status >= 500) {
                notifications.error("Error del servidor", message);
            }
            else {
                notifications.error("Error", message);
            }
        }
        return throwError(() => err);
    }));
};
const recentErrors = new Set();

/**
 * Reintenta una sola vez las lecturas contra el otro nodo cuando el activo
 * falla por red o proxy. Nunca reintenta escrituras: el usuario decide si
 * repite la acción, así no se duplican ventas, compras ni pagos.
 */
const failoverInterceptor = (req, next) => {
    const endpoints = inject(BackendEndpointService);
    const failedBaseUrl = endpoints.resolveBase(req.url);
    if (!failedBaseUrl || req.context.get(FAILOVER_ATTEMPTED)) {
        return next(req);
    }
    return next(req).pipe(catchError((error) => {
        if (!shouldRetry(error, req.method))
            return throwError(() => error);
        return from(endpoints.failover(failedBaseUrl)).pipe(switchMap((nextBaseUrl) => {
            if (!nextBaseUrl)
                return throwError(() => error);
            return next(req.clone({
                url: `${nextBaseUrl}${req.url.slice(failedBaseUrl.length)}`,
                context: req.context.set(FAILOVER_ATTEMPTED, true),
            }));
        }));
    }));
};
function shouldRetry(error, method) {
    if (!(error instanceof HttpErrorResponse))
        return false;
    return shouldRetryOnOtherNode(method, error.status, error.error);
}

class LoadingService {
    count = 0;
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    start() {
        this.count++;
        this.loading.set(true);
    }
    stop() {
        this.count = Math.max(0, this.count - 1);
        if (this.count === 0)
            this.loading.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoadingService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoadingService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoadingService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

const loadingInterceptor = (req, next) => {
    if (req.context.get(SKIP_LOADING))
        return next(req);
    const loading = inject(LoadingService);
    const config = inject(FOUNDATION_CONFIG);
    loading.start();
    return next(req).pipe(
    // El primer request contra Render puede durar todo el cold start, así que
    // el corte cubre ese escenario y no solo la latencia normal.
    timeout(config.runtime.coldStartTimeoutMs + 15_000), finalize(() => loading.stop()));
};

const dayNames = [
    "domingo",
    "lunes",
    "martes",
    "miércoles",
    "jueves",
    "viernes",
    "sábado",
];
const monthNames = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
];
/**
 * Textos de PrimeNG en español (es-CO).
 *
 * Sin esto, diálogos de confirmación, paginadores y filtros muestran etiquetas
 * en inglés dentro de una interfaz en español.
 */
const primengSpanish = {
    accept: "Sí",
    reject: "Cancelar",
    cancel: "Cancelar",
    choose: "Elegir",
    upload: "Subir",
    clear: "Limpiar",
    apply: "Aplicar",
    matchAll: "Coincidir con todos",
    matchAny: "Coincidir con cualquiera",
    addRule: "Agregar regla",
    removeRule: "Quitar regla",
    startsWith: "Empieza con",
    contains: "Contiene",
    notContains: "No contiene",
    endsWith: "Termina con",
    equals: "Igual a",
    notEquals: "Distinto de",
    noFilter: "Sin filtro",
    lt: "Menor que",
    lte: "Menor o igual que",
    gt: "Mayor que",
    gte: "Mayor o igual que",
    is: "Es",
    isNot: "No es",
    before: "Antes",
    after: "Después",
    dateIs: "La fecha es",
    dateIsNot: "La fecha no es",
    dateBefore: "La fecha es anterior a",
    dateAfter: "La fecha es posterior a",
    today: "Hoy",
    weekHeader: "Sem",
    firstDayOfWeek: 1,
    dateFormat: "dd/mm/yy",
    emptyMessage: "Sin resultados",
    emptyFilterMessage: "Sin coincidencias",
    emptySelectionMessage: "Ningún elemento seleccionado",
    emptySearchMessage: "Sin resultados",
    searchMessage: "{0} resultados disponibles",
    selectionMessage: "{0} elementos seleccionados",
    chooseYear: "Elegir año",
    chooseMonth: "Elegir mes",
    chooseDate: "Elegir fecha",
    prevDecade: "Década anterior",
    nextDecade: "Década siguiente",
    prevYear: "Año anterior",
    nextYear: "Año siguiente",
    prevMonth: "Mes anterior",
    nextMonth: "Mes siguiente",
    dayNames,
    dayNamesShort: dayNames.map((day) => day.slice(0, 3)),
    dayNamesMin: ["D", "L", "M", "M", "J", "V", "S"],
    monthNames,
    monthNamesShort: monthNames.map((month) => month.slice(0, 3)),
    aria: {
        trueLabel: "Sí",
        falseLabel: "No",
        nullLabel: "No seleccionado",
        selectAll: "Seleccionar todos",
        unselectAll: "Quitar selección",
        close: "Cerrar",
        previous: "Anterior",
        next: "Siguiente",
        navigation: "Navegación",
        scrollTop: "Desplazar arriba",
        moveTop: "Mover arriba",
        moveBottom: "Mover abajo",
        moveUp: "Subir",
        moveDown: "Bajar",
        moveAllToTarget: "Mover todos al destino",
        moveAllToSource: "Mover todos al origen",
        pageLabel: "Página {page}",
        firstPageLabel: "Primera página",
        lastPageLabel: "Última página",
        nextPageLabel: "Página siguiente",
        prevPageLabel: "Página anterior",
        rowsPerPageLabel: "Filas por página",
        jumpToPageDropdownLabel: "Ir a la página",
        jumpToPageInputLabel: "Ir a la página",
        selectRow: "Fila seleccionada",
        unselectRow: "Fila no seleccionada",
        expandRow: "Fila expandida",
        collapseRow: "Fila contraída",
        showFilterMenu: "Mostrar filtros",
        hideFilterMenu: "Ocultar filtros",
        filterOperator: "Operador del filtro",
        filterConstraint: "Restricción del filtro",
        editRow: "Editar fila",
        saveEdit: "Guardar edición",
        cancelEdit: "Cancelar edición",
        listView: "Vista de lista",
        gridView: "Vista de cuadrícula",
        slide: "Diapositiva",
        slideNumber: "{slideNumber}",
        zoomImage: "Ampliar imagen",
        zoomIn: "Acercar",
        zoomOut: "Alejar",
        rotateRight: "Girar a la derecha",
        rotateLeft: "Girar a la izquierda",
    },
};

/** Paletas PrimeNG por acento de producto. */
const NEMKIT_PRIMARY_PALETTES = {
    green: {
        50: "#EAF4EF",
        100: "#D2E8DE",
        200: "#A6D2C0",
        300: "#7BBCA2",
        400: "#4F9E7F",
        500: "#276650",
        600: "#1F5644",
        700: "#184538",
        800: "#12352B",
        900: "#0C261F",
        950: "#061812",
    },
    amber: {
        50: "#FBF1E7",
        100: "#F5DFC9",
        200: "#EBC09A",
        300: "#E0A458",
        400: "#D18C43",
        500: "#B5653A",
        600: "#9C5232",
        700: "#7F412A",
        800: "#643322",
        900: "#4B271B",
        950: "#2D170F",
    },
    blue: {
        50: "#EAF1FE",
        100: "#D3E1FC",
        200: "#AAC6F9",
        300: "#7FA8FF",
        400: "#5B8FF0",
        500: "#2E6FDB",
        600: "#255BB8",
        700: "#1D4793",
        800: "#163574",
        900: "#102657",
        950: "#091838",
    },
};
/** Preset PrimeNG con la base oscura transversal y el acento del producto. */
function createNemkitPreset(accent = "green") {
    const palette = NEMKIT_PRIMARY_PALETTES[accent] ?? NEMKIT_PRIMARY_PALETTES.green;
    return definePreset(Aura, {
        semantic: {
            primary: palette,
            colorScheme: {
                dark: {
                    primary: {
                        color: palette[500],
                        contrastColor: "#F3F6F4",
                        hoverColor: palette[600],
                        activeColor: palette[700],
                    },
                    surface: {
                        0: "#F4F7F5",
                        50: "#E3E9E5",
                        100: "#BCC7C1",
                        200: "#93A39A",
                        300: "#6E8077",
                        400: "#4B5E54",
                        500: "#35463D",
                        600: "#25332C",
                        700: "#1A241F",
                        800: "#121A15",
                        900: "#0E1411",
                        950: "#0A0F0C",
                    },
                },
            },
        },
    });
}
/** HttpClient con loading, auth, errores y failover del foundation. */
function provideFoundationHttp() {
    return makeEnvironmentProviders([
        provideHttpClient(withInterceptors([
            loadingInterceptor,
            authInterceptor,
            errorInterceptor,
            failoverInterceptor,
        ])),
        provideAppInitializer(() => inject(BackendEndpointService).initialize()),
    ]);
}
/** PrimeNG con el tema oscuro Nemkit y el acento del producto. */
function provideNemkitPrimeNG(accent = "green") {
    return providePrimeNG({
        theme: {
            preset: createNemkitPreset(accent),
            options: { darkModeSelector: ".nk-dark", cssLayer: false },
        },
        translation: primengSpanish,
    });
}
/** Locale es-CO para los pipes de Angular. */
function provideFoundationLocale() {
    return { provide: LOCALE_ID, useValue: "es-CO" };
}

/**
 * Resolución del "home" (ruta inicial) según el rol principal del usuario.
 * El front enruta a cada usuario a su espacio de rol. El backend es quien
 * autoriza de verdad; esto es navegación/UX.
 */
/** Rol efectivo (el de mayor prioridad que tenga el usuario). */
function primaryRole(roles, rolePriority) {
    if (!roles || roles.length === 0)
        return null;
    for (const role of rolePriority) {
        if (roles.includes(role))
            return role;
    }
    return null;
}
/** Ruta home del usuario según su rol principal. `/login` si no hay rol. */
function homeForRoles(roles, product) {
    const role = primaryRole(roles, product.rolePriority);
    return (role && product.roleHome[role]) || "/login";
}
/** Acceso configurado del producto a la resolución de roles. */
class RoleHomeService {
    config = inject(FOUNDATION_CONFIG);
    primaryRole(roles) {
        return primaryRole(roles, this.config.product.rolePriority);
    }
    homeForRoles(roles) {
        return homeForRoles(roles, this.config.product);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: RoleHomeService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: RoleHomeService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: RoleHomeService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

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
function roleGuard(allowed) {
    return () => {
        const store = inject(AuthStore);
        const router = inject(Router);
        const roleHome = inject(RoleHomeService);
        if (!store.isLoggedIn()) {
            router.navigateByUrl(store.loginPath());
            return false;
        }
        const roles = store.user()?.roles ?? [];
        const privileged = roles.includes("ADMIN");
        const ok = privileged || allowed.some((role) => roles.includes(role));
        if (!ok) {
            router.navigateByUrl(roleHome.homeForRoles(roles));
            return false;
        }
        return true;
    };
}

/**
 * Redirige la ruta raíz al espacio del rol del usuario autenticado.
 * Sin sesión → /login.
 */
const rootRedirectGuard = () => {
    const store = inject(AuthStore);
    const router = inject(Router);
    const roleHome = inject(RoleHomeService);
    if (!store.isLoggedIn()) {
        router.navigateByUrl(store.loginPath());
        return false;
    }
    router.navigateByUrl(roleHome.homeForRoles(store.user()?.roles));
    return false;
};

/** Facturación: instrucciones de pago del titular y consulta de pagos. */
class BillingService {
    api = inject(ApiService);
    instructions() {
        return this.api
            .get("/foundation/payments/instructions")
            .pipe(map((response) => response.data));
    }
    listMine(query = {}) {
        return this.api.list("/foundation/payments", { ...query });
    }
    listAll(query = {}) {
        return this.api.list("/foundation/sys/payments", { ...query });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BillingService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BillingService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BillingService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

class ConfirmService {
    visible = signal(false, ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
    options = signal({ title: '', message: '' }, ...(ngDevMode ? [{ debugName: "options" }] : /* istanbul ignore next */ []));
    resolveFn = null;
    /**
     * Muestra un dialog de confirmación y retorna una Promise<boolean>.
     *
     * Uso:
     *   const confirmed = await this.confirm.ask({ title: 'Delete?', message: 'This cannot be undone.' });
     *   if (confirmed) { ... }
     */
    ask(options) {
        this.options.set(options);
        this.visible.set(true);
        return new Promise(resolve => { this.resolveFn = resolve; });
    }
    accept() {
        this.visible.set(false);
        this.resolveFn?.(true);
        this.resolveFn = null;
    }
    reject() {
        this.visible.set(false);
        this.resolveFn?.(false);
        this.resolveFn = null;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ConfirmService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ConfirmService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ConfirmService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class LimitsService {
    api = inject(ApiService);
    usage = signal(null, ...(ngDevMode ? [{ debugName: "usage" }] : /* istanbul ignore next */ []));
    plans = signal([], ...(ngDevMode ? [{ debugName: "plans" }] : /* istanbul ignore next */ []));
    /**
     * Consulta los límites del tenant. Sin `force` reutiliza la caché en memoria;
     * tras crear un registro conviene refrescar con `load(true)`.
     */
    load(force = false) {
        const cached = this.usage();
        if (cached && !force)
            return of(cached);
        return this.api
            .get("/foundation/limits")
            .pipe(map((response) => response.data), tap((usage) => this.usage.set(usage)));
    }
    /** Catálogo de planes disponibles; precio y límites vienen del backend. */
    loadPlans(force = false) {
        const cached = this.plans();
        if (cached.length && !force)
            return of(cached);
        return this.api
            .get("/foundation/limits/plans")
            .pipe(map((response) => response.data ?? []), tap((plans) => this.plans.set(plans)));
    }
    status(key) {
        return this.usage()?.limits[key] ?? null;
    }
    canCreate(key) {
        const status = this.status(key);
        return status ? status.remaining > 0 : true;
    }
    /** Limpia la caché al cerrar sesión para no filtrar datos entre cuentas. */
    clear() {
        this.usage.set(null);
        this.plans.set([]);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LimitsService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LimitsService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LimitsService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

const BARCODE_CAMERA_FORMATS = [
    "ean_13",
    "ean_8",
    "upc_a",
    "upc_e",
    "code_128",
    "code_39",
    "qr_code",
];
/**
 * Envoltura de la cámara y del detector nativo. No conoce productos: entrega
 * códigos a quien la abra y libera los tracks al detenerse.
 */
class BarcodeCameraService {
    /** Requiere contexto seguro (HTTPS/localhost) y un detector disponible. */
    supported = signal(this.detectSupport(), ...(ngDevMode ? [{ debugName: "supported" }] : /* istanbul ignore next */ []));
    /**
     * Abre la cámara, reproduce en `video` y llama `onCode` por cada lectura.
     * Devuelve una función idempotente para cerrar cámara y detector.
     */
    async start(video, onCode) {
        const Detector = this.detectorConstructor();
        if (!Detector)
            throw new Error("unsupported");
        if (!navigator.mediaDevices?.getUserMedia)
            throw new Error("unsupported");
        const stream = await navigator.mediaDevices.getUserMedia({
            audio: false,
            video: {
                facingMode: { ideal: "environment" },
                width: { ideal: 1280 },
                height: { ideal: 720 },
            },
        });
        let stopped = false;
        let timer = null;
        let lastCode = "";
        let lastAt = 0;
        const stop = () => {
            if (stopped)
                return;
            stopped = true;
            if (timer)
                clearTimeout(timer);
            stream.getTracks().forEach((track) => track.stop());
            if (video.srcObject === stream)
                video.srcObject = null;
        };
        try {
            video.srcObject = stream;
            video.setAttribute("playsinline", "true");
            video.muted = true;
            await video.play();
        }
        catch (error) {
            stop();
            throw error;
        }
        const detector = new Detector({ formats: BARCODE_CAMERA_FORMATS });
        const tick = async () => {
            if (stopped)
                return;
            try {
                if (video.readyState >= 2) {
                    const results = await detector.detect(video);
                    const code = results[0]?.rawValue?.trim() ?? "";
                    const now = Date.now();
                    if (code && (code !== lastCode || now - lastAt > 1500)) {
                        lastCode = code;
                        lastAt = now;
                        onCode(code);
                    }
                }
            }
            catch {
                // Un frame fallido no detiene el escaneo.
            }
            if (!stopped)
                timer = setTimeout(tick, 180);
        };
        timer = setTimeout(tick, 250);
        return stop;
    }
    detectSupport() {
        if (typeof window === "undefined" || typeof navigator === "undefined")
            return false;
        const media = navigator.mediaDevices;
        return Boolean(media && typeof media.getUserMedia === "function" && this.detectorConstructor());
    }
    detectorConstructor() {
        if (typeof window === "undefined")
            return null;
        const ctor = window.BarcodeDetector;
        return typeof ctor === "function" ? ctor : null;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeCameraService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeCameraService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeCameraService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

const BARCODE_SENSITIVITIES = [
    { value: "high", label: "Alta (pistolas rápidas)", minLength: 3, maxKeyGapMs: 100, maxAverageGapMs: 35 },
    { value: "medium", label: "Media (recomendada)", minLength: 4, maxKeyGapMs: 120, maxAverageGapMs: 50 },
    { value: "low", label: "Baja (pistolas lentas)", minLength: 6, maxKeyGapMs: 180, maxAverageGapMs: 80 },
];
const STORAGE_KEY$1 = "nemkit.barcode.config.v1";
const DEFAULT_CONFIG = {
    enabled: true,
    minLength: 4,
    maxKeyGapMs: 120,
    maxAverageGapMs: 50,
    terminator: "any",
    prefix: "",
    suffix: "",
    beep: true,
    vibrate: true,
};
/** Ajustes de captura HID persistidos por dispositivo. */
class BarcodeConfigService {
    state = signal(this.readConfig(), ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    custom = signal(this.readCustomized(), ...(ngDevMode ? [{ debugName: "custom" }] : /* istanbul ignore next */ []));
    config = this.state.asReadonly();
    customized = this.custom.asReadonly();
    update(patch) {
        this.state.update((current) => this.sanitize({ ...current, ...patch }));
        this.custom.set(true);
        this.persist();
    }
    applySensitivity(value) {
        const preset = BARCODE_SENSITIVITIES.find((item) => item.value === value);
        if (!preset)
            return;
        this.update({
            minLength: preset.minLength,
            maxKeyGapMs: preset.maxKeyGapMs,
            maxAverageGapMs: preset.maxAverageGapMs,
        });
    }
    /** Sensibilidad que coincide con los umbrales actuales (o "medium"). */
    sensitivity() {
        const config = this.state();
        const match = BARCODE_SENSITIVITIES.find((preset) => preset.minLength === config.minLength &&
            preset.maxKeyGapMs === config.maxKeyGapMs &&
            preset.maxAverageGapMs === config.maxAverageGapMs);
        return match?.value ?? "medium";
    }
    reset() {
        this.state.set({ ...DEFAULT_CONFIG });
        this.custom.set(false);
        this.persist();
    }
    sanitize(config) {
        return {
            ...config,
            minLength: this.clamp(config.minLength, 2, 32),
            maxKeyGapMs: this.clamp(config.maxKeyGapMs, 30, 400),
            maxAverageGapMs: this.clamp(config.maxAverageGapMs, 15, 200),
            prefix: String(config.prefix ?? "").slice(0, 16),
            suffix: String(config.suffix ?? "").slice(0, 16),
        };
    }
    clamp(value, min, max) {
        const parsed = Number(value);
        if (!Number.isFinite(parsed))
            return min;
        return Math.min(max, Math.max(min, Math.round(parsed)));
    }
    readConfig() {
        if (typeof localStorage === "undefined")
            return { ...DEFAULT_CONFIG };
        try {
            const stored = localStorage.getItem(STORAGE_KEY$1);
            if (!stored)
                return { ...DEFAULT_CONFIG };
            return this.sanitize({ ...DEFAULT_CONFIG, ...JSON.parse(stored) });
        }
        catch {
            return { ...DEFAULT_CONFIG };
        }
    }
    readCustomized() {
        if (typeof localStorage === "undefined")
            return false;
        try {
            return localStorage.getItem(`${STORAGE_KEY$1}.customized`) === "1";
        }
        catch {
            return false;
        }
    }
    persist() {
        if (typeof localStorage === "undefined")
            return;
        try {
            localStorage.setItem(STORAGE_KEY$1, JSON.stringify(this.state()));
            localStorage.setItem(`${STORAGE_KEY$1}.customized`, this.custom() ? "1" : "0");
        }
        catch {
            // Sin almacenamiento disponible: la configuración vive solo en memoria.
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeConfigService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeConfigService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeConfigService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

/**
 * Enruta los escaneos al último handler registrado (el contexto activo).
 * El servicio no conoce productos, ventas ni ninguna otra pantalla: solo
 * entrega códigos a quien esté escuchando.
 */
class BarcodeDispatcherService {
    handlers = new Map();
    stack = [];
    nextId = 1;
    /** Registra un handler y devuelve la función para desregistrarlo. */
    register(handler) {
        const id = this.nextId++;
        this.handlers.set(id, handler);
        this.stack.push(id);
        return () => this.unregister(id);
    }
    unregister(id) {
        this.handlers.delete(id);
        const index = this.stack.lastIndexOf(id);
        if (index >= 0)
            this.stack.splice(index, 1);
    }
    /** `true` si algún handler consumió el escaneo. */
    dispatch(scan) {
        for (let index = this.stack.length - 1; index >= 0; index -= 1) {
            const handler = this.handlers.get(this.stack[index]);
            if (!handler)
                continue;
            if (handler(scan) === false)
                continue;
            return true;
        }
        return false;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeDispatcherService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeDispatcherService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeDispatcherService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

const MAX_BUFFER_LENGTH = 128;
const SUPPRESS_TERMINATOR_MS = 250;
const ACTIVITY_RESET_MS = 2 * 60 * 1000;
const ACTIVITY_KEY = "nemkit.barcode.lastActivity";
/**
 * Escucha la pistola USB/Bluetooth en modo HID keyboard. Los caracteres llegan
 * como teclado; se detectan por velocidad y terminador para no confundirlos con
 * la escritura humana. Emite códigos y deja que el dispatcher decida qué hacer.
 */
class BarcodeScannerService {
    document = inject(DOCUMENT);
    configService = inject(BarcodeConfigService);
    dispatcher = inject(BarcodeDispatcherService);
    scansSubject = new Subject();
    scans$ = this.scansSubject.asObservable();
    /** Actividad reciente (para el icono verde del header). */
    recent = signal(false, ...(ngDevMode ? [{ debugName: "recent" }] : /* istanbul ignore next */ []));
    state = computed(() => {
        if (!this.configService.config().enabled)
            return "off";
        if (this.recent())
            return "active";
        return this.configService.customized() ? "configured" : "idle";
    }, ...(ngDevMode ? [{ debugName: "state" }] : /* istanbul ignore next */ []));
    buffer = "";
    gaps = [];
    lastKeyAt = 0;
    settleTimer = null;
    activityTimer = null;
    snapshot = null;
    suspendDispatch = false;
    terminatorUntil = 0;
    audioContext = null;
    constructor() {
        this.document.addEventListener("keydown", this.onKeyDown, true);
        if (this.readLastActivity())
            this.markRecent();
    }
    ngOnDestroy() {
        this.document.removeEventListener("keydown", this.onKeyDown, true);
        this.clearSettleTimer();
        if (this.activityTimer)
            clearTimeout(this.activityTimer);
    }
    /**
     * Desvía los escaneos al diálogo de prueba sin ejecutar la acción de la
     * pantalla. El diálogo sigue recibiendo los códigos por `scans$`.
     */
    setDispatchSuspended(suspended) {
        this.suspendDispatch = suspended;
    }
    onKeyDown = (event) => {
        if (event.isComposing)
            return;
        if (!this.configService.config().enabled)
            return;
        const key = event.key;
        const isTerminator = key === "Enter" || key === "Tab";
        if (event.ctrlKey || event.metaKey || event.altKey || event.repeat) {
            this.resetBuffer();
            return;
        }
        if (isTerminator) {
            if (this.buffer) {
                const accepted = this.finalize(key);
                if (accepted) {
                    event.preventDefault();
                    event.stopPropagation();
                }
                return;
            }
            // Enter de un formulario que llegó justo después del fin por pausa.
            if (Date.now() < this.terminatorUntil) {
                event.preventDefault();
                event.stopPropagation();
            }
            return;
        }
        if (key === "Escape" || key === "Backspace" || key.length !== 1) {
            this.resetBuffer();
            return;
        }
        const target = event.target;
        if (target instanceof HTMLElement && this.isIgnored(target)) {
            this.resetBuffer();
            return;
        }
        if (!this.buffer) {
            this.gaps = [];
            this.captureSnapshot();
        }
        else {
            this.gaps.push(Date.now() - this.lastKeyAt);
        }
        this.lastKeyAt = Date.now();
        this.buffer += key;
        if (this.buffer.length > MAX_BUFFER_LENGTH) {
            this.resetBuffer();
            return;
        }
        this.scheduleSettle();
    };
    /**
     * Cierra la secuencia. Devuelve `true` si se trató de un escaneo válido.
     */
    finalize(terminatorKey) {
        const raw = this.buffer;
        const gaps = [...this.gaps];
        const snapshot = this.snapshot;
        this.clearSettleTimer();
        this.resetBuffer();
        if (!this.qualifies(raw, gaps)) {
            // Fue tecleo humano: no se toca el valor del campo.
            return false;
        }
        const config = this.configService.config();
        if (terminatorKey === "Enter" && config.terminator === "tab") {
            this.restoreSnapshot(snapshot);
            return false;
        }
        if (terminatorKey === "Tab" && config.terminator === "enter") {
            this.restoreSnapshot(snapshot);
            return false;
        }
        const code = this.normalize(raw);
        if (!code) {
            this.restoreSnapshot(snapshot);
            return false;
        }
        // El código no debe quedar escrito en el campo que tenía el foco.
        this.restoreSnapshot(snapshot);
        this.terminatorUntil = Date.now() + SUPPRESS_TERMINATOR_MS;
        this.emit(code, "hid");
        return true;
    }
    qualifies(raw, gaps) {
        const config = this.configService.config();
        const code = this.normalize(raw);
        if (code.length < config.minLength)
            return false;
        if (!gaps.length)
            return false;
        if (gaps.some((gap) => gap > config.maxKeyGapMs))
            return false;
        const average = gaps.reduce((sum, gap) => sum + gap, 0) / gaps.length;
        return average <= config.maxAverageGapMs;
    }
    normalize(raw) {
        const config = this.configService.config();
        let code = raw;
        if (config.prefix && code.startsWith(config.prefix)) {
            code = code.slice(config.prefix.length);
        }
        if (config.suffix && code.endsWith(config.suffix)) {
            code = code.slice(0, -config.suffix.length);
        }
        return code.trim();
    }
    scheduleSettle() {
        this.clearSettleTimer();
        const delay = this.configService.config().maxKeyGapMs + 20;
        this.settleTimer = setTimeout(() => {
            if (this.buffer)
                this.finalize();
        }, delay);
    }
    clearSettleTimer() {
        if (this.settleTimer) {
            clearTimeout(this.settleTimer);
            this.settleTimer = null;
        }
    }
    resetBuffer() {
        this.buffer = "";
        this.gaps = [];
        this.lastKeyAt = 0;
        this.snapshot = null;
    }
    captureSnapshot() {
        const element = this.document.activeElement;
        if (!(element instanceof HTMLInputElement) && !(element instanceof HTMLTextAreaElement)) {
            this.snapshot = null;
            return;
        }
        if (element.disabled || element.readOnly || element.type === "password") {
            this.snapshot = null;
            return;
        }
        this.snapshot = { element, value: element.value };
    }
    restoreSnapshot(snapshot) {
        if (!snapshot)
            return;
        const { element, value } = snapshot;
        if (element.value === value)
            return;
        element.value = value;
        // Angular escucha `input`; así se restaura también el modelo del campo.
        element.dispatchEvent(new Event("input", { bubbles: true }));
    }
    isIgnored(target) {
        if (target.closest("[data-barcode-ignore]"))
            return true;
        if (target.isContentEditable)
            return true;
        return false;
    }
    emit(code, source) {
        if (!code)
            return;
        const scan = { code, source, at: Date.now() };
        this.persistActivity(scan.at);
        this.markRecent();
        this.feedback();
        this.scansSubject.next(scan);
        if (!this.suspendDispatch)
            this.dispatcher.dispatch(scan);
    }
    feedback() {
        const config = this.configService.config();
        if (config.vibrate && typeof navigator !== "undefined" && "vibrate" in navigator) {
            try {
                navigator.vibrate(40);
            }
            catch {
                // Dispositivo sin vibración.
            }
        }
        if (config.beep)
            this.playBeep();
    }
    playBeep() {
        if (typeof window === "undefined")
            return;
        try {
            const audioScope = window;
            const AudioCtor = audioScope.AudioContext ?? audioScope.webkitAudioContext;
            if (!AudioCtor)
                return;
            this.audioContext ??= new AudioCtor();
            const context = this.audioContext;
            if (context.state === "suspended")
                void context.resume();
            const oscillator = context.createOscillator();
            const gain = context.createGain();
            oscillator.type = "sine";
            oscillator.frequency.value = 880;
            gain.gain.setValueAtTime(0.06, context.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, context.currentTime + 0.09);
            oscillator.connect(gain);
            gain.connect(context.destination);
            oscillator.start();
            oscillator.stop(context.currentTime + 0.09);
        }
        catch {
            // Audio no disponible: el escaneo sigue funcionando.
        }
    }
    markRecent() {
        this.recent.set(true);
        if (this.activityTimer)
            clearTimeout(this.activityTimer);
        this.activityTimer = setTimeout(() => this.recent.set(false), ACTIVITY_RESET_MS);
    }
    readLastActivity() {
        if (typeof localStorage === "undefined")
            return null;
        try {
            const value = Number(localStorage.getItem(ACTIVITY_KEY));
            return Number.isFinite(value) && value > 0 ? value : null;
        }
        catch {
            return null;
        }
    }
    persistActivity(at) {
        if (typeof localStorage === "undefined")
            return;
        try {
            localStorage.setItem(ACTIVITY_KEY, String(at));
        }
        catch {
            // Sin almacenamiento: se mantiene en memoria.
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeScannerService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeScannerService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeScannerService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }], ctorParameters: () => [] });

/**
 * Estado de UI compartido entre el icono del topbar y las ventanas de escaneo.
 * Vive fuera del layout para que la cámara y el diálogo se pinten por encima de
 * cualquier contexto de apilado (topbar, barra móvil, diálogos de página).
 */
class BarcodeToolsService {
    configOpen = signal(false, ...(ngDevMode ? [{ debugName: "configOpen" }] : /* istanbul ignore next */ []));
    /** Cada incremento pide abrir la cámara del overlay. */
    cameraToken = signal(0, ...(ngDevMode ? [{ debugName: "cameraToken" }] : /* istanbul ignore next */ []));
    openConfig() {
        this.configOpen.set(true);
    }
    setConfigOpen(open) {
        this.configOpen.set(open);
    }
    requestCamera() {
        this.cameraToken.update((token) => token + 1);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeToolsService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeToolsService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeToolsService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

/** Rutas de autenticación compartidas, filtradas por capacidades del producto. */
function createFoundationAuthRoutes(options = {}) {
    const routes = [
        {
            path: "login",
            loadComponent: () => Promise.resolve().then(function () { return login_component; }).then((module) => module.LoginComponent),
        },
        {
            path: "register",
            loadComponent: () => Promise.resolve().then(function () { return register_component; }).then((module) => module.RegisterComponent),
        },
        {
            path: "forgot-password",
            loadComponent: () => import('./nemkit-foundation-web-forgot-password.component-CY42YWOz.mjs').then((module) => module.ForgotPasswordComponent),
        },
        {
            path: "reset-password",
            loadComponent: () => import('./nemkit-foundation-web-reset-password.component-BLfpX1Qv.mjs').then((module) => module.ResetPasswordComponent),
        },
    ];
    if (options.supportsEmailVerification !== false) {
        routes.push({
            path: "verify-email",
            loadComponent: () => Promise.resolve().then(function () { return verifyEmail_component; }).then((module) => module.VerifyEmailComponent),
        });
    }
    if (options.supportsEmployeeLogin !== false) {
        routes.push({
            path: "employee/login",
            loadComponent: () => Promise.resolve().then(function () { return employeeLogin_component; }).then((module) => module.EmployeeLoginComponent),
        }, {
            path: "employee/forgot-password",
            loadComponent: () => import('./nemkit-foundation-web-forgot-password.component-CY42YWOz.mjs').then((module) => module.ForgotPasswordComponent),
        }, {
            path: "employee/reset-password",
            loadComponent: () => import('./nemkit-foundation-web-reset-password.component-BLfpX1Qv.mjs').then((module) => module.ResetPasswordComponent),
        });
    }
    return routes;
}
/** Compatibilidad: todas las rutas disponibles. */
const foundationAuthRoutes = createFoundationAuthRoutes();

const authGuard = () => {
    const store = inject(AuthStore);
    const router = inject(Router);
    if (!store.isLoggedIn()) {
        router.navigate(['/login']);
        return false;
    }
    return true;
};

const SCRIPT_ID = "nemkit-turnstile-script";
const SCRIPT_SRC = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
let scriptPromise = null;
/** Carga el script de Turnstile una sola vez por sesión del navegador. */
function loadTurnstile() {
    if (typeof window === "undefined")
        return Promise.reject(new Error("no-window"));
    if (window.turnstile)
        return Promise.resolve();
    if (scriptPromise)
        return scriptPromise;
    scriptPromise = new Promise((resolve, reject) => {
        const existing = document.getElementById(SCRIPT_ID);
        if (existing) {
            existing.addEventListener("load", () => resolve(), { once: true });
            existing.addEventListener("error", () => reject(new Error("turnstile-script-failed")), { once: true });
            return;
        }
        const script = document.createElement("script");
        script.id = SCRIPT_ID;
        script.src = SCRIPT_SRC;
        script.async = true;
        script.defer = true;
        script.onload = () => resolve();
        script.onerror = () => {
            scriptPromise = null;
            reject(new Error("turnstile-script-failed"));
        };
        document.head.appendChild(script);
    });
    return scriptPromise;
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
class TurnstileWidgetComponent {
    siteKey = input("", ...(ngDevMode ? [{ debugName: "siteKey" }] : /* istanbul ignore next */ []));
    action = input("register", ...(ngDevMode ? [{ debugName: "action" }] : /* istanbul ignore next */ []));
    theme = input("dark", ...(ngDevMode ? [{ debugName: "theme" }] : /* istanbul ignore next */ []));
    language = input("es", ...(ngDevMode ? [{ debugName: "language" }] : /* istanbul ignore next */ []));
    /** `execute` difiere el reto hasta que el consumidor llame a `execute()`. */
    execution = input("render", ...(ngDevMode ? [{ debugName: "execution" }] : /* istanbul ignore next */ []));
    tokenChange = output();
    failed = output();
    host;
    errorCode = signal("", ...(ngDevMode ? [{ debugName: "errorCode" }] : /* istanbul ignore next */ []));
    widgetId = null;
    token = "";
    ready = null;
    resolveReady = null;
    rejectReady = null;
    pendingExecute = null;
    ngAfterViewInit() {
        if (!this.siteKey())
            return;
        this.createReady();
        this.mount(0);
    }
    ngOnDestroy() {
        this.removeWidget();
    }
    /** Reinicia el reto para que el usuario pueda resolverlo de nuevo. */
    reset() {
        this.token = "";
        this.settleExecute("");
        this.tokenChange.emit("");
        if (this.widgetId && window.turnstile) {
            window.turnstile.reset(this.widgetId);
        }
    }
    /**
     * Resuelve el reto y devuelve el token. Solo se usa con
     * `execution="execute"`; es idempotente si ya hay un token vigente. Si el
     * widget aún se está montando (script de Cloudflare en vuelo), espera su
     * montaje antes de rendirse para no perder el envío del formulario.
     */
    async execute() {
        if (!this.siteKey())
            return "";
        if (this.token)
            return this.token;
        if (!this.widgetId || !window.turnstile) {
            if (this.ready) {
                try {
                    await this.ready;
                }
                catch {
                    /* el montaje falló; se informa abajo */
                }
            }
        }
        if (this.token)
            return this.token;
        if (!this.widgetId || !window.turnstile) {
            throw new Error(this.errorCode() || "widget-unavailable");
        }
        return new Promise((resolve, reject) => {
            this.pendingExecute = { resolve, reject };
            try {
                const result = window.turnstile.execute(this.widgetId);
                // La API nueva devuelve una promesa; la antigua resuelve por callback.
                if (result && typeof result.then === "function") {
                    result.then((token) => this.settleExecute(token), (error) => this.settleExecute("", error instanceof Error ? error : new Error(String(error))));
                }
            }
            catch (error) {
                this.settleExecute("", error instanceof Error ? error : new Error(String(error)));
            }
        });
    }
    /** Cierra la ejecución pendiente (token, reinicio o error). */
    settleExecute(token, error) {
        const pending = this.pendingExecute;
        if (!pending)
            return;
        this.pendingExecute = null;
        if (error || !token) {
            pending.reject(error ?? new Error("turnstile-token-missing"));
            return;
        }
        pending.resolve(token);
    }
    /** Reintenta el montaje tras un fallo de red o del propio widget. */
    retry() {
        this.errorCode.set("");
        this.removeWidget();
        this.createReady();
        this.mount(0);
    }
    /** Promesa que se resuelve cuando el widget queda listo para ejecutarse. */
    createReady() {
        this.ready = new Promise((resolve, reject) => {
            this.resolveReady = resolve;
            this.rejectReady = reject;
        });
        // Evita rechazos no capturados cuando nadie llama a execute().
        this.ready.catch(() => undefined);
    }
    /**
     * Monta el widget. `#host` vive dentro de `@if (siteKey)`, así que puede
     * tardar un frame en existir: se reintenta antes de declarar el fallo.
     */
    mount(attempt) {
        if (!this.siteKey())
            return;
        loadTurnstile()
            .then(() => {
            if (!this.host?.nativeElement) {
                if (attempt < 3) {
                    requestAnimationFrame(() => this.mount(attempt + 1));
                    return;
                }
                this.fail("widget-host-missing");
                return;
            }
            this.render();
        })
            .catch(() => this.fail("script-load-failed"));
    }
    render() {
        if (!window.turnstile || !this.host?.nativeElement) {
            this.fail("widget-unavailable");
            return;
        }
        this.removeWidget();
        try {
            this.widgetId = window.turnstile.render(this.host.nativeElement, {
                sitekey: this.siteKey(),
                action: this.action(),
                theme: this.theme(),
                language: this.language(),
                execution: this.execution(),
                appearance: this.execution() === "execute" ? "interaction-only" : "always",
                callback: (token) => {
                    this.token = token;
                    this.settleExecute(token);
                    this.tokenChange.emit(token);
                },
                "expired-callback": () => {
                    this.token = "";
                    this.tokenChange.emit("");
                    this.fail("expired");
                },
                "timeout-callback": () => this.fail("timeout"),
                "error-callback": (error) => this.fail(String(error ?? "turnstile-error")),
            });
            const resolve = this.resolveReady;
            this.resolveReady = null;
            this.rejectReady = null;
            resolve?.();
        }
        catch (error) {
            this.fail(String(error?.message ?? error));
        }
    }
    /** Deja el widget en estado de error visible en vez de fallar en silencio. */
    fail(code) {
        this.token = "";
        this.settleExecute("", new Error(code));
        const reject = this.rejectReady;
        this.resolveReady = null;
        this.rejectReady = null;
        reject?.(new Error(code));
        this.tokenChange.emit("");
        this.errorCode.set(code);
        this.failed.emit(code);
    }
    removeWidget() {
        this.settleExecute("", new Error("widget-removed"));
        if (this.widgetId && window.turnstile) {
            try {
                window.turnstile.remove(this.widgetId);
            }
            catch {
                /* el widget ya no existe */
            }
        }
        this.widgetId = null;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: TurnstileWidgetComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: TurnstileWidgetComponent, isStandalone: true, selector: "app-turnstile", inputs: { siteKey: { classPropertyName: "siteKey", publicName: "siteKey", isSignal: true, isRequired: false, transformFunction: null }, action: { classPropertyName: "action", publicName: "action", isSignal: true, isRequired: false, transformFunction: null }, theme: { classPropertyName: "theme", publicName: "theme", isSignal: true, isRequired: false, transformFunction: null }, language: { classPropertyName: "language", publicName: "language", isSignal: true, isRequired: false, transformFunction: null }, execution: { classPropertyName: "execution", publicName: "execution", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { tokenChange: "tokenChange", failed: "failed" }, viewQueries: [{ propertyName: "host", first: true, predicate: ["host"], descendants: true }], ngImport: i0, template: "@if (siteKey()) {\n  <div class=\"turnstile-field\" [class.turnstile-field--inline]=\"execution() === 'execute'\">\n    <div #host class=\"turnstile-host\" [class.turnstile-host--hidden]=\"!!errorCode()\"></div>\n    @if (errorCode()) {\n      <p class=\"turnstile-error\" role=\"alert\">\n        No pudimos cargar la verificaci\u00F3n de seguridad ({{ errorCode() }}).\n        <button type=\"button\" class=\"turnstile-retry\" (click)=\"retry()\">Reintentar</button>\n      </p>\n    }\n  </div>\n}\n", styles: [".turnstile-field{display:flex;flex-direction:column;gap:6px;min-height:66px}.turnstile-host{min-height:65px}.turnstile-field--inline,.turnstile-field--inline .turnstile-host{min-height:0}.turnstile-host--hidden{display:none}.turnstile-error{margin:0;color:var(--deploy-error);font-size:11px;line-height:1.5}.turnstile-retry{margin-left:4px;padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: TurnstileWidgetComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-turnstile", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (siteKey()) {\n  <div class=\"turnstile-field\" [class.turnstile-field--inline]=\"execution() === 'execute'\">\n    <div #host class=\"turnstile-host\" [class.turnstile-host--hidden]=\"!!errorCode()\"></div>\n    @if (errorCode()) {\n      <p class=\"turnstile-error\" role=\"alert\">\n        No pudimos cargar la verificaci\u00F3n de seguridad ({{ errorCode() }}).\n        <button type=\"button\" class=\"turnstile-retry\" (click)=\"retry()\">Reintentar</button>\n      </p>\n    }\n  </div>\n}\n", styles: [".turnstile-field{display:flex;flex-direction:column;gap:6px;min-height:66px}.turnstile-host{min-height:65px}.turnstile-field--inline,.turnstile-field--inline .turnstile-host{min-height:0}.turnstile-host--hidden{display:none}.turnstile-error{margin:0;color:var(--deploy-error);font-size:11px;line-height:1.5}.turnstile-retry{margin-left:4px;padding:0;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}\n"] }]
        }], propDecorators: { siteKey: [{ type: i0.Input, args: [{ isSignal: true, alias: "siteKey", required: false }] }], action: [{ type: i0.Input, args: [{ isSignal: true, alias: "action", required: false }] }], theme: [{ type: i0.Input, args: [{ isSignal: true, alias: "theme", required: false }] }], language: [{ type: i0.Input, args: [{ isSignal: true, alias: "language", required: false }] }], execution: [{ type: i0.Input, args: [{ isSignal: true, alias: "execution", required: false }] }], tokenChange: [{ type: i0.Output, args: ["tokenChange"] }], failed: [{ type: i0.Output, args: ["failed"] }], host: [{
                type: ViewChild,
                args: ["host"]
            }] } });

class LoginComponent {
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    store = inject(AuthStore);
    router = inject(Router);
    roleHome = inject(RoleHomeService);
    config = inject(FOUNDATION_CONFIG);
    product = this.config.product;
    security = this.config.security;
    turnstile;
    email = "";
    password = "";
    turnstileToken = signal("", ...(ngDevMode ? [{ debugName: "turnstileToken" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    get captchaRequired() {
        return Boolean(this.security?.turnstileSiteKey);
    }
    async onSubmit() {
        this.error.set(null);
        this.loading.set(true);
        const turnstileToken = await this.resolveTurnstileToken();
        if (this.captchaRequired && !turnstileToken) {
            this.loading.set(false);
            this.error.set("No pudimos completar la verificación de seguridad. Inténtalo de nuevo.");
            return;
        }
        this.api
            .post("/foundation/auth/users/login", {
            email: this.email,
            password: this.password,
            ...(turnstileToken ? { turnstileToken } : {}),
        }, this.silent)
            .subscribe({
            next: (res) => {
                this.loading.set(false);
                this.store.setSession(res.data.user, res.data.accessToken, res.data.refreshToken, res.data.company, "company");
                this.router.navigateByUrl(this.roleHome.homeForRoles(res.data.user?.roles));
            },
            error: (err) => {
                this.loading.set(false);
                this.turnstile?.reset();
                this.turnstileToken.set("");
                if (err?.error?.code === "EMAIL_NOT_VERIFIED") {
                    this.router.navigate(["/verify-email"], {
                        queryParams: { email: this.email },
                    });
                    return;
                }
                const code = err?.error?.code;
                if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
                    this.error.set("No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.");
                    return;
                }
                this.error.set(err.error?.message ??
                    "No pudimos iniciar sesión. Revisa tus datos.");
            },
        });
    }
    /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
    async resolveTurnstileToken() {
        if (!this.captchaRequired)
            return "";
        const current = this.turnstileToken();
        if (current)
            return current;
        try {
            const token = (await this.turnstile?.execute()) ?? "";
            this.turnstileToken.set(token);
            return token;
        }
        catch {
            return "";
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoginComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: LoginComponent, isStandalone: true, selector: "app-login", viewQueries: [{ propertyName: "turnstile", first: true, predicate: TurnstileWidgetComponent, descendants: true }], ngImport: i0, template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"\n        ><i class=\"pi pi-sparkles\"></i> {{ product.copy.login.kicker }}</span\n      >\n      <h1>{{ product.copy.login.titleLead }}<br /><em>{{ product.copy.login.titleAccent }}</em></h1>\n      <p>\n        {{ product.copy.login.description }}\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-box\"></i></span\n      ><span\n        ><small>{{ product.copy.login.highlightLabel }}</small\n        ><strong>{{ product.copy.login.highlightValue }}</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <div class=\"art-card art-card--two\">\n      <span class=\"mini-bars\"><i></i><i></i><i></i><i></i><i></i></span\n      ><span\n        ><small>{{ product.brandLabel }}</small><strong>Crece con confianza</strong></span\n      >\n    </div>\n    <span class=\"art-footer\">{{ product.copy.login.footer }}</span>\n  </div>\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">QU\u00C9 BUENO TENERTE DE VUELTA</span>\n      <h2>Inicia sesi\u00F3n</h2>\n      <p class=\"auth-lead\">{{ product.copy.login.lead }}</p>\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n      <form (ngSubmit)=\"onSubmit()\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-envelope\"></i\n          ><input\n            id=\"email\"\n            pInputText\n            [(ngModel)]=\"email\"\n            name=\"email\"\n            type=\"email\"\n            placeholder=\"tu@negocio.com\"\n            autocomplete=\"email\"\n            required\n            maxlength=\"254\"\n        /></span>\n        <div class=\"auth-field-head\">\n          <label class=\"field-label\" for=\"password\">Contrase\u00F1a <b>*</b></label>\n          <a routerLink=\"/forgot-password\" class=\"auth-inline-link\">\u00BFOlvidaste tu contrase\u00F1a?</a>\n        </div>\n        <p-password\n          inputId=\"password\"\n          [(ngModel)]=\"password\"\n          name=\"password\"\n          placeholder=\"Tu contrase\u00F1a\"\n          autocomplete=\"current-password\"\n          [toggleMask]=\"true\"\n          [feedback]=\"false\"\n          [maxLength]=\"128\"\n          styleClass=\"auth-password\"\n          inputStyleClass=\"auth-password-input\"\n          required\n        />\n        @if (security.turnstileSiteKey) {\n          <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n               entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n          <app-turnstile\n            execution=\"execute\"\n            [siteKey]=\"security.turnstileSiteKey\"\n            [action]=\"security.turnstileAction || 'register'\"\n            (tokenChange)=\"turnstileToken.set($event)\"\n          />\n        }\n        <p-button\n          type=\"submit\"\n          [label]=\"product.copy.login.cta\"\n          icon=\"pi pi-arrow-right\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          [disabled]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n      <p class=\"auth-switch\">\n        \u00BFPrimera vez aqu\u00ED?\n        <a routerLink=\"/register\"\n          >Crea tu cuenta <i class=\"pi pi-arrow-up-right\"></i\n        ></a>\n      </p>\n      @if (product.supportsEmployeeLogin) {\n        <a\n          routerLink=\"/employee/login\"\n          class=\"employee-login-callout\"\n          aria-label=\"Ir al acceso para empleados\"\n        >\n          <span class=\"employee-login-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <span class=\"employee-login-copy\">\n            <strong>\u00BFEres empleado?</strong>\n            <small>Ingresa con la cuenta que te asign\u00F3 tu empresa.</small>\n          </span>\n          <i class=\"pi pi-arrow-right employee-login-arrow\" aria-hidden=\"true\"></i>\n        </a>\n      }\n    </div>\n    <span class=\"auth-legal\"\n      >{{ product.copy.login.legal }}</span\n    >\n  </section>\n</main>\n\n@if (loading()) {\n  <div class=\"auth-security-overlay\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n    <div class=\"auth-security-card\">\n      <span class=\"auth-security-shield\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n      <span class=\"auth-security-kicker\">ACCESO SEGURO</span>\n      <h2>Estamos verificando tu acceso</h2>\n      <p>\n        Validamos tu identidad y preparamos tu panel de forma segura.\n        Esto puede tardar unos segundos.\n      </p>\n      <div class=\"auth-security-progress\" aria-hidden=\"true\"><span></span></div>\n      <small><i class=\"pi pi-lock\"></i> No cierres esta ventana</small>\n    </div>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "ngmodule", type: InputTextModule }, { kind: "directive", type: i3.InputText, selector: "[pInputText]", inputs: ["hostName", "ptInputText", "pInputTextPT", "pInputTextUnstyled", "pSize", "variant", "fluid", "invalid"] }, { kind: "ngmodule", type: PasswordModule }, { kind: "component", type: i4.Password, selector: "p-password", inputs: ["ariaLabel", "ariaLabelledBy", "label", "promptLabel", "mediumRegex", "strongRegex", "weakLabel", "mediumLabel", "maxLength", "strongLabel", "inputId", "feedback", "toggleMask", "inputStyleClass", "styleClass", "inputStyle", "showTransitionOptions", "hideTransitionOptions", "autocomplete", "placeholder", "showClear", "autofocus", "tabindex", "appendTo", "motionOptions", "overlayOptions"], outputs: ["onFocus", "onBlur", "onClear"] }, { kind: "ngmodule", type: MessageModule }, { kind: "component", type: i5.Message, selector: "p-message", inputs: ["severity", "text", "escape", "style", "styleClass", "closable", "icon", "closeIcon", "life", "showTransitionOptions", "hideTransitionOptions", "size", "variant", "motionOptions"], outputs: ["onClose"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: TurnstileWidgetComponent, selector: "app-turnstile", inputs: ["siteKey", "action", "theme", "language", "execution"], outputs: ["tokenChange", "failed"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoginComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-login", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        FormsModule,
                        ButtonModule,
                        InputTextModule,
                        PasswordModule,
                        MessageModule,
                        RouterLink,
                        TurnstileWidgetComponent,
                    ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"\n        ><i class=\"pi pi-sparkles\"></i> {{ product.copy.login.kicker }}</span\n      >\n      <h1>{{ product.copy.login.titleLead }}<br /><em>{{ product.copy.login.titleAccent }}</em></h1>\n      <p>\n        {{ product.copy.login.description }}\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-box\"></i></span\n      ><span\n        ><small>{{ product.copy.login.highlightLabel }}</small\n        ><strong>{{ product.copy.login.highlightValue }}</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <div class=\"art-card art-card--two\">\n      <span class=\"mini-bars\"><i></i><i></i><i></i><i></i><i></i></span\n      ><span\n        ><small>{{ product.brandLabel }}</small><strong>Crece con confianza</strong></span\n      >\n    </div>\n    <span class=\"art-footer\">{{ product.copy.login.footer }}</span>\n  </div>\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">QU\u00C9 BUENO TENERTE DE VUELTA</span>\n      <h2>Inicia sesi\u00F3n</h2>\n      <p class=\"auth-lead\">{{ product.copy.login.lead }}</p>\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n      <form (ngSubmit)=\"onSubmit()\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-envelope\"></i\n          ><input\n            id=\"email\"\n            pInputText\n            [(ngModel)]=\"email\"\n            name=\"email\"\n            type=\"email\"\n            placeholder=\"tu@negocio.com\"\n            autocomplete=\"email\"\n            required\n            maxlength=\"254\"\n        /></span>\n        <div class=\"auth-field-head\">\n          <label class=\"field-label\" for=\"password\">Contrase\u00F1a <b>*</b></label>\n          <a routerLink=\"/forgot-password\" class=\"auth-inline-link\">\u00BFOlvidaste tu contrase\u00F1a?</a>\n        </div>\n        <p-password\n          inputId=\"password\"\n          [(ngModel)]=\"password\"\n          name=\"password\"\n          placeholder=\"Tu contrase\u00F1a\"\n          autocomplete=\"current-password\"\n          [toggleMask]=\"true\"\n          [feedback]=\"false\"\n          [maxLength]=\"128\"\n          styleClass=\"auth-password\"\n          inputStyleClass=\"auth-password-input\"\n          required\n        />\n        @if (security.turnstileSiteKey) {\n          <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n               entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n          <app-turnstile\n            execution=\"execute\"\n            [siteKey]=\"security.turnstileSiteKey\"\n            [action]=\"security.turnstileAction || 'register'\"\n            (tokenChange)=\"turnstileToken.set($event)\"\n          />\n        }\n        <p-button\n          type=\"submit\"\n          [label]=\"product.copy.login.cta\"\n          icon=\"pi pi-arrow-right\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          [disabled]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n      <p class=\"auth-switch\">\n        \u00BFPrimera vez aqu\u00ED?\n        <a routerLink=\"/register\"\n          >Crea tu cuenta <i class=\"pi pi-arrow-up-right\"></i\n        ></a>\n      </p>\n      @if (product.supportsEmployeeLogin) {\n        <a\n          routerLink=\"/employee/login\"\n          class=\"employee-login-callout\"\n          aria-label=\"Ir al acceso para empleados\"\n        >\n          <span class=\"employee-login-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <span class=\"employee-login-copy\">\n            <strong>\u00BFEres empleado?</strong>\n            <small>Ingresa con la cuenta que te asign\u00F3 tu empresa.</small>\n          </span>\n          <i class=\"pi pi-arrow-right employee-login-arrow\" aria-hidden=\"true\"></i>\n        </a>\n      }\n    </div>\n    <span class=\"auth-legal\"\n      >{{ product.copy.login.legal }}</span\n    >\n  </section>\n</main>\n\n@if (loading()) {\n  <div class=\"auth-security-overlay\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n    <div class=\"auth-security-card\">\n      <span class=\"auth-security-shield\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n      <span class=\"auth-security-kicker\">ACCESO SEGURO</span>\n      <h2>Estamos verificando tu acceso</h2>\n      <p>\n        Validamos tu identidad y preparamos tu panel de forma segura.\n        Esto puede tardar unos segundos.\n      </p>\n      <div class=\"auth-security-progress\" aria-hidden=\"true\"><span></span></div>\n      <small><i class=\"pi pi-lock\"></i> No cierres esta ventana</small>\n    </div>\n  </div>\n}\n" }]
        }], propDecorators: { turnstile: [{
                type: ViewChild,
                args: [TurnstileWidgetComponent]
            }] } });

var login_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    LoginComponent: LoginComponent
});

/**
 * Textos legales de NemKit, empaquetados con el frontend.
 *
 * ARCHIVO GENERADO por scripts/sync-legal.mjs desde
 * `nemkit/src/modules/foundation/legal/legal.content.js`. No editar a mano.
 *
 * No se consulta al backend para mostrarlos: la copia vive aquí para que el
 * registro y las páginas legales funcionen sin red. Al cambiar el texto se
 * actualiza `LEGAL_VERSION` en el backend y se regenera este archivo; la
 * versión enviada en el registro debe coincidir con la que exige el backend.
 */
const LEGAL_UPDATED_AT = "2026-12-03";
const LEGAL_CONTACT_EMAIL = "nemkit.local@gmail.com";
const LEGAL_DOCUMENTS = [
    {
        "slug": "terminos",
        "type": "terms",
        "title": "Términos y Condiciones de Uso de NemKit",
        "version": "2026-12-03",
        "updatedAt": "2026-12-03",
        "summary": "Reglas de uso de la plataforma NemKit y de sus módulos (Inventario, Restaurante y Notificaciones): aceptación, disponibilidad, responsabilidades, propiedad intelectual y modificaciones.",
        "notice": "NemKit puede actualizar, modificar o reemplazar estos Términos y Condiciones en cualquier momento y sin previo aviso. La versión vigente es la publicada en la plataforma, con su fecha de actualización. El uso continuado del servicio después de una modificación implica su aceptación. Si no estás de acuerdo con la versión vigente, debes dejar de usar la plataforma.",
        "sections": [
            {
                "id": "aceptacion",
                "title": "1. Aceptación",
                "paragraphs": [
                    "Bienvenido a NemKit. Estos Términos y Condiciones regulan el acceso y uso de la plataforma NemKit y de cualquiera de sus módulos, funcionalidades, productos o servicios asociados, incluyendo, sin limitarse a, NemKit Inventario, NemKit Restaurante, NemKit Notificaciones y los sitios web relacionados.",
                    "Al registrarte, marcar la casilla de aceptación, acceder, navegar o utilizar la plataforma, declaras que has leído y entiendes estos Términos y Condiciones y que los aceptas de forma libre, previa y expresa.",
                    "Para usar NemKit debes ser mayor de edad y tener capacidad legal para contratar. Si usas la plataforma en nombre de una persona jurídica, declaras contar con la autorización suficiente para obligarla.",
                    "Si no estás de acuerdo con alguna de las disposiciones aquí establecidas, deberás abstenerte de registrarte y de utilizar los servicios ofrecidos por NemKit."
                ]
            },
            {
                "id": "naturaleza-del-servicio",
                "title": "2. Naturaleza del servicio",
                "paragraphs": [
                    "NemKit es una plataforma tecnológica desarrollada para facilitar la gestión de información, inventarios, operaciones comerciales, pedidos, comunicaciones y procesos administrativos mediante herramientas digitales.",
                    "La plataforma puede encontrarse en etapas de diseño, desarrollo, validación, pruebas, implementación o mejora continua, y evoluciona de forma permanente. Por tal motivo, el usuario acepta que:"
                ],
                "bullets": [
                    "Algunas funcionalidades pueden contener errores, limitaciones o cambios de comportamiento.",
                    "Determinadas características pueden ser modificadas, suspendidas o eliminadas.",
                    "Nuevos módulos, integraciones o servicios podrán ser agregados en cualquier momento.",
                    "Las versiones, interfaces y flujos pueden evolucionar sin previo aviso."
                ]
            },
            {
                "id": "cuenta-y-seguridad",
                "title": "3. Registro y seguridad de la cuenta",
                "paragraphs": [
                    "El registro crea una cuenta personal e intransferible. El usuario se compromete a mantener la confidencialidad de sus credenciales y a no compartirlas con terceros."
                ],
                "bullets": [
                    "Suministrar información veraz, completa y actualizada, y mantenerla al día.",
                    "Custodiar la contraseña y los códigos de verificación de acceso.",
                    "Notificar de inmediato a nemkit.local@gmail.com cualquier uso no autorizado o sospecha de compromiso de la cuenta.",
                    "No crear cuentas múltiples para eludir límites, sanciones o controles de seguridad.",
                    "Atender las verificaciones razonables que NemKit solicite para proteger la cuenta."
                ]
            },
            {
                "id": "disponibilidad",
                "title": "4. Disponibilidad y continuidad del servicio",
                "paragraphs": [
                    "NemKit realiza esfuerzos razonables para mantener disponible la plataforma. Sin embargo, el usuario reconoce que no existe garantía de disponibilidad permanente, ininterrumpida ni libre de errores. Por lo tanto:"
                ],
                "bullets": [
                    "El servicio puede presentar interrupciones.",
                    "Pueden existir fallas técnicas y errores de software.",
                    "Pueden realizarse mantenimientos programados o de emergencia.",
                    "La plataforma puede ser suspendida parcial o totalmente.",
                    "El servicio depende de proveedores de infraestructura, red y comunicaciones ajenos a NemKit."
                ]
            },
            {
                "id": "continuidad-y-cierre",
                "title": "5. Continuidad y cierre del servicio",
                "paragraphs": [
                    "NemKit puede finalizar, suspender o descontinuar definitivamente cualquiera de sus servicios, módulos o la totalidad del proyecto en cualquier momento y por cualquier motivo.",
                    "En caso de cierre, suspensión o descontinuación del servicio, NemKit no estará obligado a proporcionar compensaciones económicas, indemnizaciones o reembolsos, salvo que una norma imperativa disponga lo contrario.",
                    "Se recomienda a todos los usuarios mantener copias de seguridad propias de su información relevante."
                ]
            },
            {
                "id": "responsabilidad-del-usuario",
                "title": "6. Responsabilidad del usuario",
                "paragraphs": [
                    "El usuario es el único responsable de:"
                ],
                "bullets": [
                    "La información que registra y los datos que almacena.",
                    "Los productos, precios, existencias y operaciones que administra.",
                    "Las decisiones comerciales, administrativas, contables, financieras o legales que toma.",
                    "El cumplimiento de sus obligaciones tributarias, regulatorias y laborales.",
                    "Conservar sus propios respaldos de la información relevante."
                ]
            },
            {
                "id": "uso-adecuado",
                "title": "7. Uso adecuado de la plataforma",
                "paragraphs": [
                    "El usuario se compromete a utilizar NemKit de manera lícita, responsable y conforme a la legislación aplicable. Está estrictamente prohibido utilizar la plataforma para:"
                ],
                "bullets": [
                    "Actividades ilegales, fraudes o estafas.",
                    "Lavado de activos o financiación del terrorismo.",
                    "Falsificación documental o suplantación de identidad.",
                    "Distribución de software malicioso o contenido dañino.",
                    "Acceso no autorizado a sistemas, cuentas o datos de terceros.",
                    "Vulneración de derechos de propiedad intelectual o de datos personales de terceros.",
                    "Envío de comunicaciones no solicitadas (spam), extracción masiva de datos (scraping) o sobrecarga deliberada del servicio.",
                    "Evasión de límites, controles de seguridad o medidas de protección de la plataforma.",
                    "Cualquier actividad contraria a la legislación colombiana o internacional aplicable."
                ]
            },
            {
                "id": "exclusion-de-responsabilidad",
                "title": "8. Exclusión de responsabilidad por uso indebido",
                "paragraphs": [
                    "NemKit es un producto tecnológico de carácter público y educativo. La plataforma no promueve, facilita ni respalda actividades ilegales, fraudulentas o contrarias a la ley. En consecuencia, NemKit, sus propietarios, desarrolladores, administradores, colaboradores o proveedores no serán responsables por:"
                ],
                "bullets": [
                    "Actuaciones ilícitas realizadas por los usuarios.",
                    "Consecuencias derivadas del mal uso de la plataforma.",
                    "Sanciones administrativas, civiles o penales impuestas a los usuarios.",
                    "Daños ocasionados a terceros por acciones de los usuarios.",
                    "Información falsa o fraudulenta registrada dentro del sistema.",
                    "Lucro cesante, pérdida de datos o daños indirectos derivados del uso o de la imposibilidad de uso del servicio."
                ]
            },
            {
                "id": "exactitud-de-la-informacion",
                "title": "9. Exactitud de la información y ausencia de asesoría",
                "paragraphs": [
                    "NemKit no valida ni garantiza la veracidad de la información registrada, la legalidad de los productos administrados, la exactitud de los reportes generados ni el cumplimiento tributario o regulatorio del usuario.",
                    "La información almacenada es responsabilidad exclusiva del usuario que la registra. Los reportes, cálculos y proyecciones son herramientas de apoyo y no constituyen asesoría contable, tributaria, financiera o legal."
                ]
            },
            {
                "id": "facturacion-electronica",
                "title": "10. Facturación y comprobantes",
                "paragraphs": [
                    "NemKit no emite facturas electrónicas ni actúa como proveedor tecnológico de facturación electrónica. Los comprobantes de venta, recibos y reportes que genera la plataforma son documentos internos de control y soporte de la operación, y no sustituyen la factura electrónica de venta ni ningún otro documento exigido por la autoridad tributaria.",
                    "El usuario es el único responsable de emitir, validar y conservar las facturas electrónicas y los demás documentos tributarios que correspondan a sus operaciones, así como de cumplir sus obligaciones de facturación, contabilidad y reporte ante la DIAN y cualquier otra autoridad competente. Si el usuario requiere factura electrónica, debe gestionarla por su cuenta con un proveedor autorizado o con los medios que la ley exija, de forma independiente a NemKit.",
                    "NemKit no asume responsabilidad por sanciones, requerimientos, rechazos o perjuicios derivados de la falta de facturación electrónica o del incumplimiento de las obligaciones tributarias del usuario."
                ]
            },
            {
                "id": "seguridad",
                "title": "11. Seguridad",
                "paragraphs": [
                    "NemKit implementa medidas razonables de seguridad, técnicas y organizacionales, para proteger la información almacenada. Sin embargo, ningún sistema informático es completamente seguro. Por lo tanto, NemKit no garantiza la ausencia absoluta de:"
                ],
                "bullets": [
                    "Ataques informáticos.",
                    "Accesos no autorizados.",
                    "Pérdida de información.",
                    "Interrupciones externas.",
                    "Fallas de infraestructura.",
                    "Eventos fuera de control razonable."
                ]
            },
            {
                "id": "propiedad-intelectual",
                "title": "12. Propiedad intelectual",
                "paragraphs": [
                    "Todos los elementos que conforman NemKit, incluyendo código fuente, logotipos, marca, diseño, interfaces, documentación y contenido propio, son propiedad de sus respectivos titulares y se encuentran protegidos por las normas de propiedad intelectual aplicables.",
                    "Se otorga al usuario una licencia limitada, revocable, no exclusiva e intransferible para usar la plataforma conforme a estos Términos. La licencia no transfiere la titularidad de los derechos."
                ],
                "bullets": [
                    "No se permite copiar, modificar, distribuir, vender, sublicenciar, descompilar ni crear obras derivadas sin autorización previa y escrita.",
                    "El contenido que el usuario carga sigue siendo de su propiedad; el usuario autoriza a NemKit a alojarlo y procesarlo únicamente para prestar el servicio.",
                    "Las sugerencias y comentarios enviados a NemKit podrán usarse para mejorar el producto, sin obligación de compensación."
                ]
            },
            {
                "id": "datos-personales",
                "title": "13. Datos personales",
                "paragraphs": [
                    "El tratamiento de datos personales se rige por la Política de Tratamiento de Datos Personales de NemKit, que forma parte integral de estos Términos y Condiciones.",
                    "La aceptación de los Términos y de la Política es obligatoria para crear una cuenta. Las comunicaciones comerciales son opcionales y se autorizan de forma separada e independiente."
                ]
            },
            {
                "id": "modificaciones",
                "title": "14. Modificaciones de los Términos",
                "paragraphs": [
                    "NemKit podrá actualizar, modificar o reemplazar estos Términos y Condiciones en cualquier momento, total o parcialmente, sin previo aviso.",
                    "La versión publicada en la plataforma, con su fecha de actualización y número de versión, será considerada la versión vigente y reemplaza cualquier versión anterior.",
                    "Cuando los cambios sean sustanciales, NemKit procurará informarlo por medios razonables, como un aviso en la plataforma o un correo electrónico a la dirección registrada. El uso continuado del servicio después de la publicación implica la aceptación de la nueva versión; si el usuario no está de acuerdo, deberá dejar de usar la plataforma."
                ]
            },
            {
                "id": "terminacion",
                "title": "15. Terminación y suspensión de cuentas",
                "paragraphs": [
                    "NemKit podrá suspender o cancelar cuentas, total o parcialmente, cuando detecte actividades sospechosas, incumplimiento de estos Términos, comportamientos fraudulentos o riesgos para la seguridad de la plataforma.",
                    "Lo anterior podrá realizarse sin previo aviso cuando sea necesario para proteger la integridad del sistema, de otros usuarios o de terceros.",
                    "El usuario puede solicitar la eliminación de su cuenta a través del canal de contacto, sin perjuicio de las obligaciones legales de conservación de información."
                ]
            },
            {
                "id": "legislacion-aplicable",
                "title": "16. Legislación aplicable",
                "paragraphs": [
                    "Los presentes Términos y Condiciones se regirán e interpretarán de conformidad con las leyes de la República de Colombia.",
                    "Cualquier controversia relacionada con el acceso o uso de NemKit estará sometida a la jurisdicción de las autoridades competentes de Colombia, sin perjuicio de los mecanismos de solución directa y de los derechos que la ley reconozca al consumidor."
                ]
            },
            {
                "id": "contacto",
                "title": "17. Contacto",
                "paragraphs": [
                    "Para consultas relacionadas con estos Términos y Condiciones puedes escribir a nemkit.local@gmail.com o usar el canal de contacto oficial que NemKit disponga en cada momento."
                ]
            }
        ]
    },
    {
        "slug": "privacidad",
        "type": "privacy",
        "title": "Política de Tratamiento de Datos Personales de NemKit",
        "version": "2026-12-03",
        "updatedAt": "2026-12-03",
        "summary": "Cómo NemKit recopila, usa, almacena y protege los datos personales de sus usuarios, las finalidades del tratamiento, los derechos del titular y los canales para ejercerlos.",
        "notice": "NemKit puede actualizar esta Política de Tratamiento de Datos Personales en cualquier momento. La versión publicada en la plataforma, con su fecha de actualización, es la versión vigente. Los cambios sustanciales se informarán por medios razonables.",
        "sections": [
            {
                "id": "introduccion",
                "title": "1. Introducción y alcance",
                "paragraphs": [
                    "La presente Política de Tratamiento de Datos Personales describe la forma en que NemKit recopila, utiliza, almacena, protege y trata los datos personales de sus usuarios.",
                    "Esta política se aplica a NemKit Inventario, NemKit Restaurante, NemKit Notificaciones, los sitios web asociados, las aplicaciones móviles y los servicios relacionados con la plataforma.",
                    "Al registrarte y aceptar esta política autorizas el tratamiento de tus datos personales en los términos aquí descritos. La autorización para comunicaciones comerciales es independiente y opcional."
                ]
            },
            {
                "id": "responsable",
                "title": "2. Responsable del tratamiento",
                "paragraphs": [
                    "NemKit actúa como responsable del tratamiento de los datos personales suministrados por los usuarios dentro de la plataforma.",
                    "Las solicitudes relacionadas con protección de datos podrán realizarse a través de nemkit.local@gmail.com, que es el canal oficial de atención para consultas, reclamos y ejercicio de derechos."
                ]
            },
            {
                "id": "marco-normativo",
                "title": "3. Marco normativo",
                "paragraphs": [
                    "El tratamiento de datos personales realizado por NemKit se efectúa conforme a la legislación colombiana vigente, incluyendo:"
                ],
                "bullets": [
                    "Ley 1581 de 2012, por la cual se dictan disposiciones generales para la protección de datos personales.",
                    "Decreto 1377 de 2013, que reglamenta parcialmente la Ley 1581 de 2012.",
                    "Decreto 1074 de 2015, Decreto Único Reglamentario del Sector Comercio, Industria y Turismo.",
                    "Ley 1266 de 2008, cuando resulte aplicable al tratamiento de información financiera, crediticia, comercial o de servicios.",
                    "Las instrucciones y circulares de la Superintendencia de Industria y Comercio (SIC).",
                    "Demás normas que las modifiquen, sustituyan o complementen."
                ]
            },
            {
                "id": "datos-recopilados",
                "title": "4. Datos que podemos recopilar",
                "paragraphs": [
                    "Dependiendo del uso de la plataforma, podremos recopilar las siguientes categorías de datos:"
                ],
                "bullets": [
                    "Datos de identificación y contacto: nombre y apellidos, correo electrónico, número telefónico, nombre comercial o empresarial.",
                    "Datos de la cuenta: credenciales de acceso (almacenadas de forma cifrada), roles, plan y configuración.",
                    "Datos técnicos: dirección IP, tipo de dispositivo, sistema operativo, navegador utilizado, identificadores de sesión y registros de acceso.",
                    "Datos operativos: inventarios, productos, precios, pedidos, configuraciones e información cargada voluntariamente por el usuario.",
                    "Datos de uso: funcionalidades utilizadas, errores y métricas agregadas para mejorar el servicio."
                ]
            },
            {
                "id": "finalidades",
                "title": "5. Finalidades del tratamiento",
                "paragraphs": [
                    "Los datos personales podrán ser utilizados para las siguientes finalidades necesarias para la prestación del servicio:"
                ],
                "bullets": [
                    "Crear y administrar cuentas de usuario y verificar su identidad.",
                    "Permitir el funcionamiento de la plataforma y de sus módulos.",
                    "Brindar soporte técnico y atender consultas o reclamos.",
                    "Mejorar funcionalidades y desarrollar nuevas características.",
                    "Generar análisis estadísticos y métricas agregadas.",
                    "Detectar y prevenir actividades fraudulentas o abusos.",
                    "Cumplir obligaciones legales y requerimientos de autoridades competentes.",
                    "Gestionar incidentes de seguridad y auditar accesos.",
                    "Comunicar cambios sustanciales en los Términos o en esta Política."
                ]
            },
            {
                "id": "autorizacion",
                "title": "6. Autorización y prueba del consentimiento",
                "paragraphs": [
                    "Al crear una cuenta, el usuario acepta de forma previa, expresa e informada los Términos y Condiciones y esta Política mediante una casilla obligatoria e independiente de cualquier otra autorización.",
                    "NemKit conserva evidencia de la aceptación: versión del documento aceptado, fecha y hora, dirección IP y agente de usuario del dispositivo. Esa evidencia permite demostrar cuándo y bajo qué condiciones se otorgó la autorización.",
                    "El usuario puede consultar y actualizar sus autorizaciones desde su cuenta o solicitarlo por el canal de contacto."
                ]
            },
            {
                "id": "comunicaciones-promocionales",
                "title": "7. Comunicaciones comerciales (autorización opcional)",
                "paragraphs": [
                    "De forma separada e independiente de la aceptación de los Términos y de esta Política, el usuario puede autorizar a NemKit para utilizar sus datos de contacto con el fin de enviar:"
                ],
                "bullets": [
                    "Promociones, descuentos y beneficios.",
                    "Novedades, noticias sobre el producto e invitaciones a pruebas beta.",
                    "Información sobre nuevas funcionalidades y comunicaciones comerciales relacionadas con los servicios de NemKit."
                ],
                "paragraphsAfter": [
                    "Esta autorización es opcional: negarla o revocarla no impide crear la cuenta ni usar la plataforma. El usuario podrá revocarla en cualquier momento desde su cuenta, mediante el enlace de baja de cada comunicación o escribiendo al canal de contacto."
                ]
            },
            {
                "id": "datos-sensibles-y-menores",
                "title": "8. Datos sensibles y menores de edad",
                "paragraphs": [
                    "NemKit no solicita ni requiere datos sensibles (por ejemplo, datos de salud, biométricos, de origen racial o étnico, opiniones políticas, convicciones religiosas o datos de menores de edad) para prestar sus servicios. El usuario debe abstenerse de cargarlos en la plataforma.",
                    "El servicio está dirigido a personas mayores de edad con capacidad legal. NemKit no recopila conscientemente datos de menores. Si se detecta su registro, la cuenta podrá ser suspendida y los datos tratados conforme a la ley.",
                    "Si el usuario carga datos de terceros (por ejemplo, de sus empleados o clientes), declara contar con la autorización o base legal necesaria y asume la responsabilidad frente a esos titulares."
                ]
            },
            {
                "id": "comparticion",
                "title": "9. Compartición de información y encargados",
                "paragraphs": [
                    "NemKit podrá utilizar proveedores tecnológicos que actúan como encargados del tratamiento para la prestación de sus servicios, incluyendo alojamiento, bases de datos, analítica, monitoreo, correo electrónico y seguridad informática.",
                    "Los proveedores únicamente podrán acceder a la información necesaria para la prestación de sus servicios, bajo obligaciones de confidencialidad y seguridad. NemKit no vende datos personales a terceros.",
                    "NemKit podrá revelar información cuando exista una obligación legal, un requerimiento de autoridad competente o una orden judicial."
                ]
            },
            {
                "id": "transferencia-internacional",
                "title": "10. Transferencia y almacenamiento internacional",
                "paragraphs": [
                    "Algunos proveedores tecnológicos utilizados por NemKit podrán almacenar o procesar datos fuera de Colombia. En esos casos NemKit adopta medidas razonables para que el tratamiento mantenga niveles adecuados de protección.",
                    "Al utilizar la plataforma, el usuario autoriza dicho tratamiento cuando sea necesario para la correcta prestación de los servicios y conforme a la normativa aplicable sobre transferencia internacional de datos."
                ]
            },
            {
                "id": "conservacion",
                "title": "11. Conservación de la información",
                "paragraphs": [
                    "Los datos podrán conservarse mientras:"
                ],
                "bullets": [
                    "Exista una relación activa con el usuario.",
                    "Sea necesario para la prestación de los servicios.",
                    "Existan obligaciones legales, contables o contractuales pendientes.",
                    "Se requiera para fines de seguridad, auditoría o atención de controversias."
                ],
                "paragraphsAfter": [
                    "Cuando los datos dejen de ser necesarios y no exista obligación legal de conservarlos, se eliminarán o anonimizarán de forma segura."
                ]
            },
            {
                "id": "seguridad",
                "title": "12. Seguridad de la información",
                "paragraphs": [
                    "NemKit adopta medidas técnicas y organizacionales razonables para proteger la información de sus usuarios, incluyendo control de acceso, cifrado de credenciales, registros de auditoría y monitoreo de seguridad.",
                    "Sin embargo, el usuario reconoce que ningún sistema tecnológico puede garantizar seguridad absoluta frente a ataques cibernéticos, accesos no autorizados, fallos de infraestructura, pérdida accidental de información o eventos de fuerza mayor."
                ]
            },
            {
                "id": "derechos-del-titular",
                "title": "13. Derechos del titular",
                "paragraphs": [
                    "De conformidad con la legislación colombiana, el titular de los datos podrá:"
                ],
                "bullets": [
                    "Conocer, actualizar y rectificar sus datos personales.",
                    "Solicitar prueba de la autorización otorgada.",
                    "Ser informado sobre el uso que se ha dado a sus datos.",
                    "Presentar quejas ante la Superintendencia de Industria y Comercio (SIC) por infracciones a la normativa de protección de datos.",
                    "Revocar la autorización y solicitar la supresión de sus datos cuando proceda.",
                    "Acceder de forma gratuita a sus datos personales."
                ],
                "paragraphsAfter": [
                    "Para ejercer estos derechos puedes escribir a nemkit.local@gmail.com indicando tu nombre, documento de identificación, la solicitud concreta y los datos que permitan atenderla. Las consultas se atienden dentro de los quince (15) días hábiles siguientes y los reclamos dentro de los quince (15) días hábiles siguientes, con posibilidad de prórroga de ocho (8) días hábiles cuando la ley lo permita.",
                    "Si la solicitud se presenta de forma incompleta, se pedirá su subsanación dentro de los cinco (5) días siguientes. El titular también puede acudir a la SIC una vez agotado el trámite de consulta o reclamo ante NemKit."
                ]
            },
            {
                "id": "cookies",
                "title": "14. Cookies y tecnologías similares",
                "paragraphs": [
                    "La plataforma puede usar cookies, almacenamiento local y tecnologías similares estrictamente necesarias para mantener la sesión, recordar preferencias y proteger la seguridad del servicio.",
                    "Cuando se incorporen herramientas de analítica o publicidad, se informará en la plataforma y se solicitará la autorización que corresponda. El usuario puede limitar o eliminar las cookies desde la configuración de su navegador, aunque algunas funcionalidades podrían dejar de operar correctamente."
                ]
            },
            {
                "id": "modificaciones",
                "title": "15. Modificaciones de la Política",
                "paragraphs": [
                    "NemKit podrá actualizar esta Política de Tratamiento de Datos Personales en cualquier momento, total o parcialmente.",
                    "La versión publicada en la plataforma, con su fecha de actualización y número de versión, será considerada la versión vigente. Cuando los cambios sean sustanciales, NemKit procurará informarlo por medios razonables y, si la ley lo exige, solicitará una nueva autorización."
                ]
            },
            {
                "id": "contacto",
                "title": "16. Contacto",
                "paragraphs": [
                    "Para consultas, solicitudes, actualizaciones, correcciones, revocatorias o eliminación de datos personales puedes escribir a nemkit.local@gmail.com o usar el canal oficial que NemKit disponga para tal fin."
                ]
            }
        ]
    }
];
const LEGAL_VERSIONS = {
    "termsVersion": "2026-12-03",
    "privacyVersion": "2026-12-03",
    "termsSlug": "terminos",
    "privacySlug": "privacidad",
    "updatedAt": "2026-12-03"
};
/** Documento por slug para las páginas públicas. */
function findLegalDocument(slug) {
    return LEGAL_DOCUMENTS.find((document) => document.slug === slug);
}

/** Tipos del módulo legal transversal (contenido estático + consentimiento). */

const MONTHS_ES = [
    "enero",
    "febrero",
    "marzo",
    "abril",
    "mayo",
    "junio",
    "julio",
    "agosto",
    "septiembre",
    "octubre",
    "noviembre",
    "diciembre",
];
/** Formatea una fecha ISO (`YYYY-MM-DD` o completa) sin desfase de zona horaria. */
function formatLegalDate(value) {
    if (!value)
        return "";
    const [year, month, day] = value.slice(0, 10).split("-").map(Number);
    if (!year || !month || !day)
        return value;
    return `${day} de ${MONTHS_ES[month - 1] ?? ""} de ${year}`.trim();
}
/** Resúmenes para el índice local; el contenido completo no se pide al backend. */
function localSummaries() {
    return LEGAL_DOCUMENTS.map(({ sections, notice, ...summary }) => summary);
}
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
class LegalService {
    api = inject(ApiService);
    /** Índice local de documentos vigentes + versiones que exige el registro. */
    documents() {
        return of({
            success: true,
            message: "OK",
            data: { documents: localSummaries(), current: LEGAL_VERSIONS },
        });
    }
    /** Documento completo local (`terminos`, `privacidad`). */
    document(slug) {
        const document = findLegalDocument(slug);
        if (!document) {
            return throwError(() => new Error(`Legal document not found: ${slug}`));
        }
        return of({ success: true, message: "OK", data: document });
    }
    /** Consentimiento del usuario autenticado. */
    consent() {
        return this.api.get("/foundation/legal/consent");
    }
    /** Autorización opcional de comunicaciones comerciales. */
    updateMarketingConsent(marketingConsent) {
        return this.api.put("/foundation/legal/consent", { marketingConsent });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

const DOCUMENT_TYPES = [
    { value: "CC", label: "Cédula de ciudadanía" },
    { value: "NIT", label: "NIT" },
];
class RegisterComponent {
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    router = inject(Router);
    store = inject(AuthStore);
    roleHome = inject(RoleHomeService);
    config = inject(FOUNDATION_CONFIG);
    legal = inject(LegalService);
    product = this.config.product;
    security = this.config.security;
    documentTypes = DOCUMENT_TYPES;
    turnstile;
    fullName = "";
    companyName = "";
    email = "";
    phone = "";
    documentType = "CC";
    documentNumber = "";
    password = "";
    turnstileToken = signal("", ...(ngDevMode ? [{ debugName: "turnstileToken" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    /** Versiones publicadas que el usuario está aceptando. */
    legalVersions = signal(null, ...(ngDevMode ? [{ debugName: "legalVersions" }] : /* istanbul ignore next */ []));
    acceptedTerms = false;
    marketingConsent = false;
    ngOnInit() {
        this.loadLegalVersions();
    }
    /**
     * Las versiones salen del contenido legal empaquetado con el frontend; no se
     * consulta al backend para mostrarlo. Se envían en el registro para que el
     * backend rechace (409) una aceptación de una versión vieja.
     */
    loadLegalVersions() {
        this.legal.documents().subscribe({
            next: (response) => this.legalVersions.set(response.data.current),
            error: () => this.legalVersions.set(null),
        });
    }
    get captchaRequired() {
        return Boolean(this.security?.turnstileSiteKey);
    }
    async onSubmit(form) {
        this.error.set(null);
        if (!this.acceptedTerms) {
            this.error.set("Debes aceptar los Términos y Condiciones y la Política de Tratamiento de Datos Personales para continuar.");
            return;
        }
        // No se consume la verificación si faltan datos: el reto solo corre con un
        // formulario válido y la intención explícita de registrarse.
        if (form.invalid) {
            form.control.markAllAsTouched();
            this.error.set("Revisa los datos: hay campos obligatorios incompletos o con formato inválido.");
            return;
        }
        this.loading.set(true);
        const turnstileToken = await this.resolveTurnstileToken();
        if (this.captchaRequired && !turnstileToken) {
            this.loading.set(false);
            this.error.set("No pudimos completar la verificación de seguridad. Inténtalo de nuevo.");
            return;
        }
        const legal = this.legalVersions();
        this.api
            .post("/foundation/auth/users/register", {
            fullName: this.fullName,
            companyName: this.companyName,
            email: this.email,
            phone: this.phone,
            documentType: this.documentType,
            documentNumber: this.documentNumber,
            password: this.password,
            acceptedTerms: true,
            marketingConsent: this.marketingConsent,
            ...(legal
                ? { termsVersion: legal.termsVersion, privacyVersion: legal.privacyVersion }
                : {}),
            ...(turnstileToken ? { turnstileToken } : {}),
            ...(this.product.businessType
                ? { businessType: this.product.businessType }
                : {}),
        }, this.silent)
            .subscribe({
            next: (response) => {
                this.loading.set(false);
                if (this.product.supportsEmailVerification === false) {
                    this.store.setSession(response.data?.user, response.data?.accessToken, response.data?.refreshToken, response.data?.company);
                    this.router.navigateByUrl(this.roleHome.homeForRoles(response.data?.user?.roles));
                    return;
                }
                this.router.navigate(["/verify-email"], {
                    queryParams: {
                        email: this.email,
                        sent: response.data?.verificationEmailSent === false ? "0" : "1",
                    },
                });
            },
            error: (error) => {
                this.loading.set(false);
                this.turnstile?.reset();
                // 409: los documentos cambiaron; refrescar la versión evita que el
                // usuario reintente con una versión que ya no se acepta.
                if (error.status === 409)
                    this.loadLegalVersions();
                const code = error.error?.code;
                if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
                    this.error.set("No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.");
                    return;
                }
                this.error.set(error.error?.message ??
                    "No pudimos crear tu cuenta. Inténtalo de nuevo.");
            },
        });
    }
    /**
     * Obtiene el token de Turnstile. En modo `execute` el widget no resuelve el
     * reto al montarse: se lanza aquí, cuando el usuario ya envió el formulario.
     * Si el reto falla o se cancela se devuelve vacío y el registro se detiene.
     */
    async resolveTurnstileToken() {
        if (!this.captchaRequired)
            return "";
        const current = this.turnstileToken();
        if (current)
            return current;
        try {
            const token = (await this.turnstile?.execute()) ?? "";
            this.turnstileToken.set(token);
            return token;
        }
        catch {
            return "";
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: RegisterComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: RegisterComponent, isStandalone: true, selector: "app-register", viewQueries: [{ propertyName: "turnstile", first: true, predicate: TurnstileWidgetComponent, descendants: true }], ngImport: i0, template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"\n        ><i class=\"pi pi-sparkles\"></i> {{ product.copy.register.kicker }}</span\n      >\n      <h1>{{ product.copy.register.titleLead }}<br /><em>{{ product.copy.register.titleAccent }}</em></h1>\n      <p>\n        {{ product.copy.register.description }}\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-chart-line\"></i></span\n      ><span\n        ><small>{{ product.copy.register.highlightLabel }}</small><strong>{{ product.copy.register.highlightValue }}</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">{{ product.copy.register.footer }}</span>\n  </div>\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">EMPIEZA GRATIS</span>\n      <h2>Crea tu cuenta</h2>\n      <p class=\"auth-lead\">\n        {{ product.copy.register.lead }}\n      </p>\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n      <form #registerForm=\"ngForm\" (ngSubmit)=\"onSubmit(registerForm)\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"fullName\">Nombre completo <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-user\"></i\n          ><input\n            id=\"fullName\"\n            pInputText\n            [(ngModel)]=\"fullName\"\n            name=\"fullName\"\n            placeholder=\"Tu nombre\"\n            autocomplete=\"name\"\n            required\n            minlength=\"2\"\n            maxlength=\"100\"\n        /></span>\n        <label class=\"field-label\" for=\"companyName\">{{ product.copy.register.companyLabel }}</label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-building\"></i\n          ><input\n            id=\"companyName\"\n            pInputText\n            [(ngModel)]=\"companyName\"\n            name=\"companyName\"\n            [placeholder]=\"product.copy.register.companyPlaceholder\"\n            autocomplete=\"organization\"\n            maxlength=\"100\"\n        /></span>\n        <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-envelope\"></i\n          ><input\n            id=\"email\"\n            pInputText\n            [(ngModel)]=\"email\"\n            name=\"email\"\n            type=\"email\"\n            email\n            placeholder=\"tu@negocio.com\"\n            autocomplete=\"email\"\n            required\n            maxlength=\"254\"\n        /></span>\n        <label class=\"field-label\" for=\"phone\">N\u00FAmero de celular <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-mobile\"></i\n          ><input\n            id=\"phone\"\n            pInputText\n            [(ngModel)]=\"phone\"\n            name=\"phone\"\n            type=\"tel\"\n            inputmode=\"tel\"\n            placeholder=\"+57 300 123 4567\"\n            autocomplete=\"tel\"\n            required\n            minlength=\"7\"\n            maxlength=\"20\"\n            pattern=\"[+0-9 ()-]{7,20}\"\n        /></span>\n        <label class=\"field-label\" for=\"documentType\">Tipo de identificaci\u00F3n <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-id-card\"></i\n          ><select\n            id=\"documentType\"\n            [(ngModel)]=\"documentType\"\n            name=\"documentType\"\n            required\n          >\n            @for (type of documentTypes; track type.value) {\n              <option [value]=\"type.value\">{{ type.label }}</option>\n            }\n          </select></span\n        >\n        <label class=\"field-label\" for=\"documentNumber\">N\u00FAmero de identificaci\u00F3n <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-id-card\"></i\n          ><input\n            id=\"documentNumber\"\n            pInputText\n            [(ngModel)]=\"documentNumber\"\n            name=\"documentNumber\"\n            placeholder=\"Ej. 1098765432\"\n            autocomplete=\"off\"\n            required\n            minlength=\"4\"\n            maxlength=\"40\"\n            pattern=\"[0-9A-Za-z.\\-]{4,40}\"\n        /></span>\n        <label class=\"field-label\" for=\"password\">Contrase\u00F1a <b>*</b></label>\n        <p-password\n          inputId=\"password\"\n          [(ngModel)]=\"password\"\n          name=\"password\"\n          placeholder=\"Al menos 6 caracteres\"\n          autocomplete=\"new-password\"\n          [toggleMask]=\"true\"\n          [feedback]=\"false\"\n          [maxLength]=\"128\"\n          styleClass=\"auth-password\"\n          inputStyleClass=\"auth-password-input\"\n          required\n          [minlength]=\"6\"\n        />\n        @if (security.turnstileSiteKey) {\n          <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n               entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n          <app-turnstile\n            execution=\"execute\"\n            [siteKey]=\"security.turnstileSiteKey\"\n            [action]=\"security.turnstileAction || 'register'\"\n            (tokenChange)=\"turnstileToken.set($event)\"\n          />\n        }\n        <div class=\"auth-consent\">\n          <label class=\"auth-consent-row\">\n            <input\n              type=\"checkbox\"\n              [(ngModel)]=\"acceptedTerms\"\n              name=\"acceptedTerms\"\n              class=\"auth-consent-input\"\n            />\n            <span class=\"auth-consent-text\">\n              He le\u00EDdo y acepto los\n              <a routerLink=\"/legal/terminos\" target=\"_blank\" rel=\"noopener\"\n                >T\u00E9rminos y Condiciones</a\n              >\n              y la\n              <a routerLink=\"/legal/privacidad\" target=\"_blank\" rel=\"noopener\"\n                >Pol\u00EDtica de Tratamiento de Datos Personales</a\n              >\n              de NemKit. <b>*</b>\n            </span>\n          </label>\n          <label class=\"auth-consent-row\">\n            <input\n              type=\"checkbox\"\n              [(ngModel)]=\"marketingConsent\"\n              name=\"marketingConsent\"\n              class=\"auth-consent-input\"\n            />\n            <span class=\"auth-consent-text\">\n              Autorizo recibir promociones, novedades y comunicaciones\n              comerciales de NemKit. <em>Opcional</em>\n            </span>\n          </label>\n          @if (legalVersions(); as legal) {\n            <p class=\"auth-consent-version\">\n              Versi\u00F3n vigente: {{ legal.updatedAt }}. NemKit puede modificar\n              estos documentos en cualquier momento; la versi\u00F3n publicada es la\n              que aplica.\n            </p>\n          }\n        </div>\n        <p-button\n          type=\"submit\"\n          [label]=\"product.copy.register.cta\"\n          icon=\"pi pi-arrow-right\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          [disabled]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n      <p class=\"auth-switch\">\n        \u00BFYa tienes una cuenta?\n        <a routerLink=\"/login\"\n          >Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n        ></a>\n      </p>\n    </div>\n    <span class=\"auth-legal\"\n      >{{ product.copy.register.legal }}</span\n    >\n  </section>\n</main>\n\n@if (loading()) {\n  <div class=\"auth-security-overlay\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n    <div class=\"auth-security-card\">\n      <span class=\"auth-security-shield\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n      <span class=\"auth-security-kicker\">REGISTRO SEGURO</span>\n      <h2>Estamos validando tu registro</h2>\n      <p>\n        Verificamos la seguridad de tu cuenta y preparamos tu espacio.\n        Esto puede tardar unos segundos.\n      </p>\n      <div class=\"auth-security-progress\" aria-hidden=\"true\"><span></span></div>\n      <small><i class=\"pi pi-lock\"></i> No cierres esta ventana</small>\n    </div>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.CheckboxControlValueAccessor, selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MinLengthValidator, selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]", inputs: ["minlength"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.PatternValidator, selector: "[pattern][formControlName],[pattern][formControl],[pattern][ngModel]", inputs: ["pattern"] }, { kind: "directive", type: i1.EmailValidator, selector: "[email][formControlName],[email][formControl],[email][ngModel]", inputs: ["email"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "ngmodule", type: InputTextModule }, { kind: "directive", type: i3.InputText, selector: "[pInputText]", inputs: ["hostName", "ptInputText", "pInputTextPT", "pInputTextUnstyled", "pSize", "variant", "fluid", "invalid"] }, { kind: "ngmodule", type: PasswordModule }, { kind: "component", type: i4.Password, selector: "p-password", inputs: ["ariaLabel", "ariaLabelledBy", "label", "promptLabel", "mediumRegex", "strongRegex", "weakLabel", "mediumLabel", "maxLength", "strongLabel", "inputId", "feedback", "toggleMask", "inputStyleClass", "styleClass", "inputStyle", "showTransitionOptions", "hideTransitionOptions", "autocomplete", "placeholder", "showClear", "autofocus", "tabindex", "appendTo", "motionOptions", "overlayOptions"], outputs: ["onFocus", "onBlur", "onClear"] }, { kind: "ngmodule", type: MessageModule }, { kind: "component", type: i5.Message, selector: "p-message", inputs: ["severity", "text", "escape", "style", "styleClass", "closable", "icon", "closeIcon", "life", "showTransitionOptions", "hideTransitionOptions", "size", "variant", "motionOptions"], outputs: ["onClose"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: TurnstileWidgetComponent, selector: "app-turnstile", inputs: ["siteKey", "action", "theme", "language", "execution"], outputs: ["tokenChange", "failed"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: RegisterComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-register", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        FormsModule,
                        ButtonModule,
                        InputTextModule,
                        PasswordModule,
                        MessageModule,
                        RouterLink,
                        TurnstileWidgetComponent,
                    ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"\n        ><i class=\"pi pi-sparkles\"></i> {{ product.copy.register.kicker }}</span\n      >\n      <h1>{{ product.copy.register.titleLead }}<br /><em>{{ product.copy.register.titleAccent }}</em></h1>\n      <p>\n        {{ product.copy.register.description }}\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-chart-line\"></i></span\n      ><span\n        ><small>{{ product.copy.register.highlightLabel }}</small><strong>{{ product.copy.register.highlightValue }}</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">{{ product.copy.register.footer }}</span>\n  </div>\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">EMPIEZA GRATIS</span>\n      <h2>Crea tu cuenta</h2>\n      <p class=\"auth-lead\">\n        {{ product.copy.register.lead }}\n      </p>\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n      <form #registerForm=\"ngForm\" (ngSubmit)=\"onSubmit(registerForm)\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"fullName\">Nombre completo <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-user\"></i\n          ><input\n            id=\"fullName\"\n            pInputText\n            [(ngModel)]=\"fullName\"\n            name=\"fullName\"\n            placeholder=\"Tu nombre\"\n            autocomplete=\"name\"\n            required\n            minlength=\"2\"\n            maxlength=\"100\"\n        /></span>\n        <label class=\"field-label\" for=\"companyName\">{{ product.copy.register.companyLabel }}</label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-building\"></i\n          ><input\n            id=\"companyName\"\n            pInputText\n            [(ngModel)]=\"companyName\"\n            name=\"companyName\"\n            [placeholder]=\"product.copy.register.companyPlaceholder\"\n            autocomplete=\"organization\"\n            maxlength=\"100\"\n        /></span>\n        <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-envelope\"></i\n          ><input\n            id=\"email\"\n            pInputText\n            [(ngModel)]=\"email\"\n            name=\"email\"\n            type=\"email\"\n            email\n            placeholder=\"tu@negocio.com\"\n            autocomplete=\"email\"\n            required\n            maxlength=\"254\"\n        /></span>\n        <label class=\"field-label\" for=\"phone\">N\u00FAmero de celular <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-mobile\"></i\n          ><input\n            id=\"phone\"\n            pInputText\n            [(ngModel)]=\"phone\"\n            name=\"phone\"\n            type=\"tel\"\n            inputmode=\"tel\"\n            placeholder=\"+57 300 123 4567\"\n            autocomplete=\"tel\"\n            required\n            minlength=\"7\"\n            maxlength=\"20\"\n            pattern=\"[+0-9 ()-]{7,20}\"\n        /></span>\n        <label class=\"field-label\" for=\"documentType\">Tipo de identificaci\u00F3n <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-id-card\"></i\n          ><select\n            id=\"documentType\"\n            [(ngModel)]=\"documentType\"\n            name=\"documentType\"\n            required\n          >\n            @for (type of documentTypes; track type.value) {\n              <option [value]=\"type.value\">{{ type.label }}</option>\n            }\n          </select></span\n        >\n        <label class=\"field-label\" for=\"documentNumber\">N\u00FAmero de identificaci\u00F3n <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-id-card\"></i\n          ><input\n            id=\"documentNumber\"\n            pInputText\n            [(ngModel)]=\"documentNumber\"\n            name=\"documentNumber\"\n            placeholder=\"Ej. 1098765432\"\n            autocomplete=\"off\"\n            required\n            minlength=\"4\"\n            maxlength=\"40\"\n            pattern=\"[0-9A-Za-z.\\-]{4,40}\"\n        /></span>\n        <label class=\"field-label\" for=\"password\">Contrase\u00F1a <b>*</b></label>\n        <p-password\n          inputId=\"password\"\n          [(ngModel)]=\"password\"\n          name=\"password\"\n          placeholder=\"Al menos 6 caracteres\"\n          autocomplete=\"new-password\"\n          [toggleMask]=\"true\"\n          [feedback]=\"false\"\n          [maxLength]=\"128\"\n          styleClass=\"auth-password\"\n          inputStyleClass=\"auth-password-input\"\n          required\n          [minlength]=\"6\"\n        />\n        @if (security.turnstileSiteKey) {\n          <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n               entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n          <app-turnstile\n            execution=\"execute\"\n            [siteKey]=\"security.turnstileSiteKey\"\n            [action]=\"security.turnstileAction || 'register'\"\n            (tokenChange)=\"turnstileToken.set($event)\"\n          />\n        }\n        <div class=\"auth-consent\">\n          <label class=\"auth-consent-row\">\n            <input\n              type=\"checkbox\"\n              [(ngModel)]=\"acceptedTerms\"\n              name=\"acceptedTerms\"\n              class=\"auth-consent-input\"\n            />\n            <span class=\"auth-consent-text\">\n              He le\u00EDdo y acepto los\n              <a routerLink=\"/legal/terminos\" target=\"_blank\" rel=\"noopener\"\n                >T\u00E9rminos y Condiciones</a\n              >\n              y la\n              <a routerLink=\"/legal/privacidad\" target=\"_blank\" rel=\"noopener\"\n                >Pol\u00EDtica de Tratamiento de Datos Personales</a\n              >\n              de NemKit. <b>*</b>\n            </span>\n          </label>\n          <label class=\"auth-consent-row\">\n            <input\n              type=\"checkbox\"\n              [(ngModel)]=\"marketingConsent\"\n              name=\"marketingConsent\"\n              class=\"auth-consent-input\"\n            />\n            <span class=\"auth-consent-text\">\n              Autorizo recibir promociones, novedades y comunicaciones\n              comerciales de NemKit. <em>Opcional</em>\n            </span>\n          </label>\n          @if (legalVersions(); as legal) {\n            <p class=\"auth-consent-version\">\n              Versi\u00F3n vigente: {{ legal.updatedAt }}. NemKit puede modificar\n              estos documentos en cualquier momento; la versi\u00F3n publicada es la\n              que aplica.\n            </p>\n          }\n        </div>\n        <p-button\n          type=\"submit\"\n          [label]=\"product.copy.register.cta\"\n          icon=\"pi pi-arrow-right\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          [disabled]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n      <p class=\"auth-switch\">\n        \u00BFYa tienes una cuenta?\n        <a routerLink=\"/login\"\n          >Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n        ></a>\n      </p>\n    </div>\n    <span class=\"auth-legal\"\n      >{{ product.copy.register.legal }}</span\n    >\n  </section>\n</main>\n\n@if (loading()) {\n  <div class=\"auth-security-overlay\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n    <div class=\"auth-security-card\">\n      <span class=\"auth-security-shield\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n      <span class=\"auth-security-kicker\">REGISTRO SEGURO</span>\n      <h2>Estamos validando tu registro</h2>\n      <p>\n        Verificamos la seguridad de tu cuenta y preparamos tu espacio.\n        Esto puede tardar unos segundos.\n      </p>\n      <div class=\"auth-security-progress\" aria-hidden=\"true\"><span></span></div>\n      <small><i class=\"pi pi-lock\"></i> No cierres esta ventana</small>\n    </div>\n  </div>\n}\n" }]
        }], propDecorators: { turnstile: [{
                type: ViewChild,
                args: [TurnstileWidgetComponent]
            }] } });

var register_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    RegisterComponent: RegisterComponent
});

class VerifyEmailComponent {
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    store = inject(AuthStore);
    router = inject(Router);
    route = inject(ActivatedRoute);
    roleHome = inject(RoleHomeService);
    product = inject(FOUNDATION_CONFIG).product;
    email = this.route.snapshot.queryParamMap.get("email") ?? "";
    code = "";
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    notice = signal(this.route.snapshot.queryParamMap.get("sent") === "0"
        ? "La cuenta se creó, pero el correo no pudo enviarse. Reenvía el código."
        : null, ...(ngDevMode ? [{ debugName: "notice" }] : /* istanbul ignore next */ []));
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    resendLoading = signal(false, ...(ngDevMode ? [{ debugName: "resendLoading" }] : /* istanbul ignore next */ []));
    cooldown = signal(0, ...(ngDevMode ? [{ debugName: "cooldown" }] : /* istanbul ignore next */ []));
    timer = null;
    ngOnDestroy() {
        if (this.timer)
            clearInterval(this.timer);
    }
    submit() {
        this.error.set(null);
        this.notice.set(null);
        if (!this.email) {
            this.error.set("No encontramos el correo de la cuenta. Vuelve a registrarte.");
            return;
        }
        if (!/^\d{4,8}$/.test(this.code.trim())) {
            this.error.set("Escribe el código de 6 dígitos que enviamos a tu correo.");
            return;
        }
        this.loading.set(true);
        this.api
            .post("/foundation/auth/users/verify-email", {
            email: this.email,
            code: this.code.trim(),
        }, this.silent)
            .subscribe({
            next: (response) => {
                this.loading.set(false);
                const data = response.data ?? {};
                if (data.accessToken && data.refreshToken) {
                    this.store.setSession(data.user, data.accessToken, data.refreshToken, data.company, "company");
                    this.router.navigateByUrl(this.roleHome.homeForRoles(data.user?.roles));
                    return;
                }
                this.router.navigateByUrl("/login");
            },
            error: (err) => {
                this.loading.set(false);
                this.error.set(this.messageFor(err));
            },
        });
    }
    resend() {
        if (this.cooldown() > 0 || this.resendLoading())
            return;
        this.error.set(null);
        this.notice.set(null);
        if (!this.email) {
            this.error.set("No encontramos el correo de la cuenta.");
            return;
        }
        this.resendLoading.set(true);
        this.api
            .post("/foundation/auth/users/resend-verification", { email: this.email }, this.silent)
            .subscribe({
            next: () => {
                this.resendLoading.set(false);
                this.notice.set("Código reenviado. Revisa tu correo y la carpeta de spam.");
                this.startCooldown(60);
            },
            error: (err) => {
                this.resendLoading.set(false);
                if (err?.error?.code === "OTP_RESEND_TOO_SOON") {
                    this.error.set("Espera un momento antes de pedir otro código.");
                    return;
                }
                this.error.set(this.messageFor(err));
            },
        });
    }
    startCooldown(seconds) {
        this.cooldown.set(seconds);
        if (this.timer)
            clearInterval(this.timer);
        this.timer = setInterval(() => {
            if (this.cooldown() <= 1) {
                this.cooldown.set(0);
                if (this.timer)
                    clearInterval(this.timer);
                this.timer = null;
                return;
            }
            this.cooldown.update((value) => value - 1);
        }, 1000);
    }
    messageFor(error) {
        const code = error?.error?.code;
        if (code === "OTP_EXPIRED")
            return "El código venció. Pide uno nuevo.";
        if (code === "OTP_INVALID")
            return "El código no es correcto. Revísalo e intenta de nuevo.";
        if (code === "OTP_ATTEMPTS_EXCEEDED")
            return "Demasiados intentos. Pide un código nuevo.";
        if (code === "EMAIL_ALREADY_VERIFIED")
            return "Esta cuenta ya está verificada. Inicia sesión.";
        if (code === "EMAIL_NOT_CONFIGURED")
            return "El envío de correos no está configurado. Intenta más tarde.";
        if (code === "EMAIL_SEND_FAILED")
            return "No pudimos enviar el correo. Intenta reenviar el código.";
        return error?.error?.message ?? "No pudimos verificar el código. Intenta de nuevo.";
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: VerifyEmailComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: VerifyEmailComponent, isStandalone: true, selector: "app-verify-email", ngImport: i0, template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-envelope\"></i> UN \u00DALTIMO PASO</span>\n      <h1>Revisa tu correo.<br /><em>Activa tu cuenta.</em></h1>\n      <p>\n        Te enviamos un c\u00F3digo para confirmar que el correo es tuyo. Sin ese\n        paso, la cuenta todav\u00EDa no puede entrar al sistema.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span\n        ><small>SEGURIDAD</small><strong>Tu cuenta, solo tuya</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">REVISA SPAM SI NO LO ENCUENTRAS.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">VERIFICA TU CORREO</span>\n      <h2>Activa tu cuenta</h2>\n      <p class=\"auth-lead\">\n        Enviamos un c\u00F3digo de 6 d\u00EDgitos a\n        <strong>{{ email || \"tu correo\" }}</strong>. Vence en 10 minutos.\n      </p>\n\n      <div class=\"verify-note\">\n        <i class=\"pi pi-info-circle\" aria-hidden=\"true\"></i>\n        <p>\n          Si no ves el correo, revisa la carpeta de <strong>spam</strong> y marca\n          el remitente como seguro.\n        </p>\n      </div>\n\n      @if (notice()) {\n        <p-message severity=\"success\" [text]=\"notice()!\" class=\"auth-message\" />\n      }\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n\n      <form (ngSubmit)=\"submit()\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"code\">C\u00F3digo de verificaci\u00F3n <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-key\"></i\n          ><input\n            id=\"code\"\n            pInputText\n            [(ngModel)]=\"code\"\n            name=\"code\"\n            inputmode=\"numeric\"\n            pattern=\"[0-9]*\"\n            placeholder=\"000000\"\n            autocomplete=\"one-time-code\"\n            maxlength=\"8\"\n            required\n        /></span>\n        <p-button\n          type=\"submit\"\n          label=\"Verificar y entrar\"\n          icon=\"pi pi-check\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n\n      <div class=\"verify-resend\">\n        <button\n          type=\"button\"\n          class=\"text-button\"\n          [disabled]=\"cooldown() > 0 || resendLoading()\"\n          (click)=\"resend()\"\n        >\n          @if (resendLoading()) {\n            Enviando\u2026\n          } @else if (cooldown() > 0) {\n            Reenviar en {{ cooldown() }} s\n          } @else {\n            Reenviar c\u00F3digo\n          }\n        </button>\n      </div>\n\n      <p class=\"auth-switch\">\n        \u00BFYa verificaste?\n        <a routerLink=\"/login\">Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i></a>\n      </p>\n    </div>\n\n    <span class=\"auth-legal\">\n      El c\u00F3digo es de un solo uso y vence en 10 minutos.\n    </span>\n  </section>\n</main>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.PatternValidator, selector: "[pattern][formControlName],[pattern][formControl],[pattern][ngModel]", inputs: ["pattern"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "ngmodule", type: InputTextModule }, { kind: "directive", type: i3.InputText, selector: "[pInputText]", inputs: ["hostName", "ptInputText", "pInputTextPT", "pInputTextUnstyled", "pSize", "variant", "fluid", "invalid"] }, { kind: "ngmodule", type: MessageModule }, { kind: "component", type: i5.Message, selector: "p-message", inputs: ["severity", "text", "escape", "style", "styleClass", "closable", "icon", "closeIcon", "life", "showTransitionOptions", "hideTransitionOptions", "size", "variant", "motionOptions"], outputs: ["onClose"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: VerifyEmailComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-verify-email", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, ButtonModule, InputTextModule, MessageModule, RouterLink], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-envelope\"></i> UN \u00DALTIMO PASO</span>\n      <h1>Revisa tu correo.<br /><em>Activa tu cuenta.</em></h1>\n      <p>\n        Te enviamos un c\u00F3digo para confirmar que el correo es tuyo. Sin ese\n        paso, la cuenta todav\u00EDa no puede entrar al sistema.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span\n        ><small>SEGURIDAD</small><strong>Tu cuenta, solo tuya</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">REVISA SPAM SI NO LO ENCUENTRAS.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">VERIFICA TU CORREO</span>\n      <h2>Activa tu cuenta</h2>\n      <p class=\"auth-lead\">\n        Enviamos un c\u00F3digo de 6 d\u00EDgitos a\n        <strong>{{ email || \"tu correo\" }}</strong>. Vence en 10 minutos.\n      </p>\n\n      <div class=\"verify-note\">\n        <i class=\"pi pi-info-circle\" aria-hidden=\"true\"></i>\n        <p>\n          Si no ves el correo, revisa la carpeta de <strong>spam</strong> y marca\n          el remitente como seguro.\n        </p>\n      </div>\n\n      @if (notice()) {\n        <p-message severity=\"success\" [text]=\"notice()!\" class=\"auth-message\" />\n      }\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n\n      <form (ngSubmit)=\"submit()\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"code\">C\u00F3digo de verificaci\u00F3n <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-key\"></i\n          ><input\n            id=\"code\"\n            pInputText\n            [(ngModel)]=\"code\"\n            name=\"code\"\n            inputmode=\"numeric\"\n            pattern=\"[0-9]*\"\n            placeholder=\"000000\"\n            autocomplete=\"one-time-code\"\n            maxlength=\"8\"\n            required\n        /></span>\n        <p-button\n          type=\"submit\"\n          label=\"Verificar y entrar\"\n          icon=\"pi pi-check\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n\n      <div class=\"verify-resend\">\n        <button\n          type=\"button\"\n          class=\"text-button\"\n          [disabled]=\"cooldown() > 0 || resendLoading()\"\n          (click)=\"resend()\"\n        >\n          @if (resendLoading()) {\n            Enviando\u2026\n          } @else if (cooldown() > 0) {\n            Reenviar en {{ cooldown() }} s\n          } @else {\n            Reenviar c\u00F3digo\n          }\n        </button>\n      </div>\n\n      <p class=\"auth-switch\">\n        \u00BFYa verificaste?\n        <a routerLink=\"/login\">Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i></a>\n      </p>\n    </div>\n\n    <span class=\"auth-legal\">\n      El c\u00F3digo es de un solo uso y vence en 10 minutos.\n    </span>\n  </section>\n</main>\n" }]
        }] });

var verifyEmail_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    VerifyEmailComponent: VerifyEmailComponent
});

class EmployeeLoginComponent {
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    store = inject(AuthStore);
    router = inject(Router);
    roleHome = inject(RoleHomeService);
    config = inject(FOUNDATION_CONFIG);
    product = this.config.product;
    security = this.config.security;
    turnstile;
    email = "";
    password = "";
    turnstileToken = signal("", ...(ngDevMode ? [{ debugName: "turnstileToken" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    get captchaRequired() {
        return Boolean(this.security?.turnstileSiteKey);
    }
    async onSubmit() {
        this.error.set(null);
        this.loading.set(true);
        const turnstileToken = await this.resolveTurnstileToken();
        if (this.captchaRequired && !turnstileToken) {
            this.loading.set(false);
            this.error.set("No pudimos completar la verificación de seguridad. Inténtalo de nuevo.");
            return;
        }
        this.api
            .post("/foundation/auth/employees/login", {
            email: this.email,
            password: this.password,
            ...(turnstileToken ? { turnstileToken } : {}),
        }, this.silent)
            .subscribe({
            next: (res) => {
                this.loading.set(false);
                this.store.setSession(res.data.user, res.data.accessToken, res.data.refreshToken, res.data.company, "employee");
                this.router.navigateByUrl(this.roleHome.homeForRoles(res.data.user?.roles));
            },
            error: (err) => {
                this.loading.set(false);
                this.turnstile?.reset();
                this.turnstileToken.set("");
                const code = err?.error?.code;
                if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
                    this.error.set("No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.");
                    return;
                }
                this.error.set(err.error?.message ?? "No pudimos iniciar sesión. Revisa tus datos.");
            },
        });
    }
    /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
    async resolveTurnstileToken() {
        if (!this.captchaRequired)
            return "";
        const current = this.turnstileToken();
        if (current)
            return current;
        try {
            const token = (await this.turnstile?.execute()) ?? "";
            this.turnstileToken.set(token);
            return token;
        }
        catch {
            return "";
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: EmployeeLoginComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: EmployeeLoginComponent, isStandalone: true, selector: "app-employee-login", viewQueries: [{ propertyName: "turnstile", first: true, predicate: TurnstileWidgetComponent, descendants: true }], ngImport: i0, template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/employee/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }} \u00B7 EQUIPO</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"\n        ><i class=\"pi pi-id-card\"></i> ACCESO DEL EQUIPO</span\n      >\n      <h1>Tu turno,<br /><em>empieza aqu\u00ED.</em></h1>\n      <p>\n        Entra con tu cuenta de empleado para tomar pedidos, cocinar, entregar o\n        cobrar seg\u00FAn tu rol.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-users\"></i></span\n      ><span\n        ><small>TU EQUIPO</small><strong>Cada quien en lo suyo</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <div class=\"art-card art-card--two\">\n      <span class=\"mini-bars\"><i></i><i></i><i></i><i></i><i></i></span\n      ><span\n        ><small>OPERACI\u00D3N</small><strong>R\u00E1pido y claro</strong></span\n      >\n    </div>\n    <span class=\"art-footer\">CADA ROL, SU ESPACIO.</span>\n  </div>\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/employee/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }} \u00B7 EQUIPO</small></span\n        ></a\n      >\n    </div>\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">HOLA DE NUEVO</span>\n      <h2>Acceso de empleados</h2>\n      <p class=\"auth-lead\">Ingresa con tu cuenta de empleado.</p>\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n      <form (ngSubmit)=\"onSubmit()\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-envelope\"></i\n          ><input\n            id=\"email\"\n            pInputText\n            [(ngModel)]=\"email\"\n            name=\"email\"\n            type=\"email\"\n            placeholder=\"tu@correo.com\"\n            autocomplete=\"email\"\n            required\n            maxlength=\"254\"\n        /></span>\n        <div class=\"auth-field-head\">\n          <label class=\"field-label\" for=\"password\">Contrase\u00F1a <b>*</b></label>\n          <a routerLink=\"/employee/forgot-password\" class=\"auth-inline-link\">\u00BFOlvidaste tu contrase\u00F1a?</a>\n        </div>\n        <p-password\n          inputId=\"password\"\n          [(ngModel)]=\"password\"\n          name=\"password\"\n          placeholder=\"Tu contrase\u00F1a\"\n          autocomplete=\"current-password\"\n          [toggleMask]=\"true\"\n          [feedback]=\"false\"\n          [maxLength]=\"128\"\n          styleClass=\"auth-password\"\n          inputStyleClass=\"auth-password-input\"\n          required\n        />\n        @if (security.turnstileSiteKey) {\n          <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n               entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n          <app-turnstile\n            execution=\"execute\"\n            [siteKey]=\"security.turnstileSiteKey\"\n            [action]=\"security.turnstileAction || 'register'\"\n            (tokenChange)=\"turnstileToken.set($event)\"\n          />\n        }\n        <p-button\n          type=\"submit\"\n          label=\"Entrar\"\n          icon=\"pi pi-arrow-right\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          [disabled]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n      <p class=\"auth-switch\">\n        \u00BFEres una empresa?\n        <a routerLink=\"/login\">Inicia sesi\u00F3n aqu\u00ED <i class=\"pi pi-arrow-up-right\"></i></a>\n      </p>\n    </div>\n    <span class=\"auth-legal\"\n      >Tu acceso depende del rol que te asign\u00F3 tu empresa.</span\n    >\n  </section>\n</main>\n\n@if (loading()) {\n  <div class=\"auth-security-overlay\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n    <div class=\"auth-security-card\">\n      <span class=\"auth-security-shield\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n      <span class=\"auth-security-kicker\">ACCESO SEGURO</span>\n      <h2>Estamos verificando tu acceso</h2>\n      <p>\n        Validamos tu identidad y preparamos tu espacio de trabajo de forma segura.\n        Esto puede tardar unos segundos.\n      </p>\n      <div class=\"auth-security-progress\" aria-hidden=\"true\"><span></span></div>\n      <small><i class=\"pi pi-lock\"></i> No cierres esta ventana</small>\n    </div>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "ngmodule", type: InputTextModule }, { kind: "directive", type: i3.InputText, selector: "[pInputText]", inputs: ["hostName", "ptInputText", "pInputTextPT", "pInputTextUnstyled", "pSize", "variant", "fluid", "invalid"] }, { kind: "ngmodule", type: PasswordModule }, { kind: "component", type: i4.Password, selector: "p-password", inputs: ["ariaLabel", "ariaLabelledBy", "label", "promptLabel", "mediumRegex", "strongRegex", "weakLabel", "mediumLabel", "maxLength", "strongLabel", "inputId", "feedback", "toggleMask", "inputStyleClass", "styleClass", "inputStyle", "showTransitionOptions", "hideTransitionOptions", "autocomplete", "placeholder", "showClear", "autofocus", "tabindex", "appendTo", "motionOptions", "overlayOptions"], outputs: ["onFocus", "onBlur", "onClear"] }, { kind: "ngmodule", type: MessageModule }, { kind: "component", type: i5.Message, selector: "p-message", inputs: ["severity", "text", "escape", "style", "styleClass", "closable", "icon", "closeIcon", "life", "showTransitionOptions", "hideTransitionOptions", "size", "variant", "motionOptions"], outputs: ["onClose"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: TurnstileWidgetComponent, selector: "app-turnstile", inputs: ["siteKey", "action", "theme", "language", "execution"], outputs: ["tokenChange", "failed"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: EmployeeLoginComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-employee-login", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        FormsModule,
                        ButtonModule,
                        InputTextModule,
                        PasswordModule,
                        MessageModule,
                        RouterLink,
                        TurnstileWidgetComponent,
                    ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a routerLink=\"/employee/login\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }} \u00B7 EQUIPO</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"\n        ><i class=\"pi pi-id-card\"></i> ACCESO DEL EQUIPO</span\n      >\n      <h1>Tu turno,<br /><em>empieza aqu\u00ED.</em></h1>\n      <p>\n        Entra con tu cuenta de empleado para tomar pedidos, cocinar, entregar o\n        cobrar seg\u00FAn tu rol.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-users\"></i></span\n      ><span\n        ><small>TU EQUIPO</small><strong>Cada quien en lo suyo</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <div class=\"art-card art-card--two\">\n      <span class=\"mini-bars\"><i></i><i></i><i></i><i></i><i></i></span\n      ><span\n        ><small>OPERACI\u00D3N</small><strong>R\u00E1pido y claro</strong></span\n      >\n    </div>\n    <span class=\"art-footer\">CADA ROL, SU ESPACIO.</span>\n  </div>\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a routerLink=\"/employee/login\" class=\"brand\"\n        ><span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }} \u00B7 EQUIPO</small></span\n        ></a\n      >\n    </div>\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">HOLA DE NUEVO</span>\n      <h2>Acceso de empleados</h2>\n      <p class=\"auth-lead\">Ingresa con tu cuenta de empleado.</p>\n      @if (error()) {\n        <p-message severity=\"error\" [text]=\"error()!\" class=\"auth-message\" />\n      }\n      <form (ngSubmit)=\"onSubmit()\" class=\"auth-form\">\n        <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n        <span class=\"input-wrap\"\n          ><i class=\"pi pi-envelope\"></i\n          ><input\n            id=\"email\"\n            pInputText\n            [(ngModel)]=\"email\"\n            name=\"email\"\n            type=\"email\"\n            placeholder=\"tu@correo.com\"\n            autocomplete=\"email\"\n            required\n            maxlength=\"254\"\n        /></span>\n        <div class=\"auth-field-head\">\n          <label class=\"field-label\" for=\"password\">Contrase\u00F1a <b>*</b></label>\n          <a routerLink=\"/employee/forgot-password\" class=\"auth-inline-link\">\u00BFOlvidaste tu contrase\u00F1a?</a>\n        </div>\n        <p-password\n          inputId=\"password\"\n          [(ngModel)]=\"password\"\n          name=\"password\"\n          placeholder=\"Tu contrase\u00F1a\"\n          autocomplete=\"current-password\"\n          [toggleMask]=\"true\"\n          [feedback]=\"false\"\n          [maxLength]=\"128\"\n          styleClass=\"auth-password\"\n          inputStyleClass=\"auth-password-input\"\n          required\n        />\n        @if (security.turnstileSiteKey) {\n          <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n               entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n          <app-turnstile\n            execution=\"execute\"\n            [siteKey]=\"security.turnstileSiteKey\"\n            [action]=\"security.turnstileAction || 'register'\"\n            (tokenChange)=\"turnstileToken.set($event)\"\n          />\n        }\n        <p-button\n          type=\"submit\"\n          label=\"Entrar\"\n          icon=\"pi pi-arrow-right\"\n          iconPos=\"right\"\n          [loading]=\"loading()\"\n          [disabled]=\"loading()\"\n          styleClass=\"auth-submit\"\n        />\n      </form>\n      <p class=\"auth-switch\">\n        \u00BFEres una empresa?\n        <a routerLink=\"/login\">Inicia sesi\u00F3n aqu\u00ED <i class=\"pi pi-arrow-up-right\"></i></a>\n      </p>\n    </div>\n    <span class=\"auth-legal\"\n      >Tu acceso depende del rol que te asign\u00F3 tu empresa.</span\n    >\n  </section>\n</main>\n\n@if (loading()) {\n  <div class=\"auth-security-overlay\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n    <div class=\"auth-security-card\">\n      <span class=\"auth-security-shield\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n      <span class=\"auth-security-kicker\">ACCESO SEGURO</span>\n      <h2>Estamos verificando tu acceso</h2>\n      <p>\n        Validamos tu identidad y preparamos tu espacio de trabajo de forma segura.\n        Esto puede tardar unos segundos.\n      </p>\n      <div class=\"auth-security-progress\" aria-hidden=\"true\"><span></span></div>\n      <small><i class=\"pi pi-lock\"></i> No cierres esta ventana</small>\n    </div>\n  </div>\n}\n" }]
        }], propDecorators: { turnstile: [{
                type: ViewChild,
                args: [TurnstileWidgetComponent]
            }] } });

var employeeLogin_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    EmployeeLoginComponent: EmployeeLoginComponent
});

/**
 * Formulario transversal para reportar bugs, hallazgos o sugerencias.
 * Disponible para cualquier usuario autenticado desde su espacio de trabajo.
 */
class FeedbackComponent {
    api = inject(ApiService);
    notifications = inject(NotificationService);
    types = [
        { value: "bug", label: "Error / Bug", icon: "pi pi-exclamation-triangle" },
        { value: "suggestion", label: "Sugerencia", icon: "pi pi-lightbulb" },
        { value: "other", label: "Otro", icon: "pi pi-comment" },
    ];
    type = "bug";
    title = "";
    description = "";
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    sent = signal(false, ...(ngDevMode ? [{ debugName: "sent" }] : /* istanbul ignore next */ []));
    submit() {
        const title = this.title.trim();
        const description = this.description.trim();
        if (title.length < 3) {
            this.notifications.warn("Falta el título", "Escribe un título breve (mínimo 3 caracteres).");
            return;
        }
        if (description.length < 3) {
            this.notifications.warn("Falta la descripción", "Cuéntanos qué pasó o qué sugieres.");
            return;
        }
        this.saving.set(true);
        this.api.post("/foundation/feedback", { type: this.type, title, description }).subscribe({
            next: () => {
                this.saving.set(false);
                this.sent.set(true);
                this.title = "";
                this.description = "";
                this.type = "bug";
                this.notifications.success("Reporte enviado", "Gracias por ayudarnos a mejorar.");
            },
            error: (err) => {
                this.saving.set(false);
                const detail = err?.error?.message || "No se pudo enviar el reporte. Intenta de nuevo.";
                this.notifications.error("No se pudo enviar", detail);
            },
        });
    }
    reset() {
        this.sent.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: FeedbackComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: FeedbackComponent, isStandalone: true, selector: "app-feedback", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">AY\u00DADANOS A MEJORAR</p>\n    <h1>Reportar un problema</h1>\n    <p class=\"heading-subtitle\">Cu\u00E9ntanos sobre un error, un hallazgo o una idea. Tu reporte llega directo al equipo.</p>\n  </div>\n</div>\n\n<section class=\"panel feedback-panel\">\n  @if (sent()) {\n    <div class=\"feedback-sent\">\n      <span class=\"feedback-sent-icon\"><i class=\"pi pi-check-circle\"></i></span>\n      <strong>\u00A1Reporte enviado!</strong>\n      <p>Gracias por tomarte el tiempo. Lo revisaremos pronto.</p>\n      <button class=\"button button-secondary\" (click)=\"reset()\"><i class=\"pi pi-plus\"></i> Enviar otro</button>\n    </div>\n  } @else {\n    <form (ngSubmit)=\"submit()\" class=\"dialog-form\">\n      <label class=\"form-field\">\n        <span>Tipo de reporte</span>\n        <div class=\"feedback-types\">\n          @for (option of types; track option.value) {\n            <button type=\"button\" class=\"feedback-type\" [class.feedback-type--active]=\"type === option.value\" (click)=\"type = option.value\">\n              <i [class]=\"option.icon\"></i><span>{{ option.label }}</span>\n            </button>\n          }\n        </div>\n      </label>\n\n      <label class=\"form-field\">\n        <span>T\u00EDtulo <b>*</b></span>\n        <input [(ngModel)]=\"title\" name=\"title\" maxlength=\"100\" required placeholder=\"Ej. No puedo guardar una venta\" />\n      </label>\n\n      <label class=\"form-field\">\n        <span>Descripci\u00F3n <b>*</b></span>\n        <textarea [(ngModel)]=\"description\" name=\"description\" rows=\"6\" maxlength=\"1000\" required placeholder=\"\u00BFQu\u00E9 pas\u00F3? \u00BFQu\u00E9 esperabas que pasara? Pasos para reproducirlo si aplica.\"></textarea>\n        <small class=\"field-hint-inline\">{{ description.length }}/1000</small>\n      </label>\n\n      <div class=\"dialog-actions\">\n        <button class=\"button button-primary\" [disabled]=\"saving()\">\n          <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-send'\"></i>{{ saving() ? \"Enviando\u2026\" : \"Enviar reporte\" }}\n        </button>\n      </div>\n    </form>\n  }\n</section>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: FeedbackComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-feedback", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">AY\u00DADANOS A MEJORAR</p>\n    <h1>Reportar un problema</h1>\n    <p class=\"heading-subtitle\">Cu\u00E9ntanos sobre un error, un hallazgo o una idea. Tu reporte llega directo al equipo.</p>\n  </div>\n</div>\n\n<section class=\"panel feedback-panel\">\n  @if (sent()) {\n    <div class=\"feedback-sent\">\n      <span class=\"feedback-sent-icon\"><i class=\"pi pi-check-circle\"></i></span>\n      <strong>\u00A1Reporte enviado!</strong>\n      <p>Gracias por tomarte el tiempo. Lo revisaremos pronto.</p>\n      <button class=\"button button-secondary\" (click)=\"reset()\"><i class=\"pi pi-plus\"></i> Enviar otro</button>\n    </div>\n  } @else {\n    <form (ngSubmit)=\"submit()\" class=\"dialog-form\">\n      <label class=\"form-field\">\n        <span>Tipo de reporte</span>\n        <div class=\"feedback-types\">\n          @for (option of types; track option.value) {\n            <button type=\"button\" class=\"feedback-type\" [class.feedback-type--active]=\"type === option.value\" (click)=\"type = option.value\">\n              <i [class]=\"option.icon\"></i><span>{{ option.label }}</span>\n            </button>\n          }\n        </div>\n      </label>\n\n      <label class=\"form-field\">\n        <span>T\u00EDtulo <b>*</b></span>\n        <input [(ngModel)]=\"title\" name=\"title\" maxlength=\"100\" required placeholder=\"Ej. No puedo guardar una venta\" />\n      </label>\n\n      <label class=\"form-field\">\n        <span>Descripci\u00F3n <b>*</b></span>\n        <textarea [(ngModel)]=\"description\" name=\"description\" rows=\"6\" maxlength=\"1000\" required placeholder=\"\u00BFQu\u00E9 pas\u00F3? \u00BFQu\u00E9 esperabas que pasara? Pasos para reproducirlo si aplica.\"></textarea>\n        <small class=\"field-hint-inline\">{{ description.length }}/1000</small>\n      </label>\n\n      <div class=\"dialog-actions\">\n        <button class=\"button button-primary\" [disabled]=\"saving()\">\n          <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-send'\"></i>{{ saving() ? \"Enviando\u2026\" : \"Enviar reporte\" }}\n        </button>\n      </div>\n    </form>\n  }\n</section>\n" }]
        }] });

var feedback_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    FeedbackComponent: FeedbackComponent
});

/**
 * Ruta transversal del formulario de reporte. Se monta en el shell de cada rol
 * para que cualquier usuario pueda reportar desde su espacio de trabajo.
 */
const foundationFeedbackRoutes = [
    {
        path: "feedback",
        loadComponent: () => Promise.resolve().then(function () { return feedback_component; }).then((module) => module.FeedbackComponent),
    },
];

/**
 * Páginas legales públicas y transversales. Los slugs son estables porque los
 * enlaces del registro y de los correos apuntan a ellos.
 */
function createFoundationLegalRoutes() {
    return [
        {
            path: "legal",
            children: [
                { path: "", pathMatch: "full", redirectTo: "terminos" },
                {
                    path: "terminos",
                    title: "Términos y Condiciones — Nemkit",
                    data: { slug: "terminos" },
                    loadComponent: () => Promise.resolve().then(function () { return legalDocument_component; }).then((module) => module.LegalDocumentComponent),
                },
                {
                    path: "privacidad",
                    title: "Política de Tratamiento de Datos — Nemkit",
                    data: { slug: "privacidad" },
                    loadComponent: () => Promise.resolve().then(function () { return legalDocument_component; }).then((module) => module.LegalDocumentComponent),
                },
            ],
        },
    ];
}
const foundationLegalRoutes = createFoundationLegalRoutes();

/**
 * Página pública que renderiza un documento legal empaquetado con el frontend.
 * No consulta al backend: el contenido y su versión viajan en `legal.content.ts`
 * y deben coincidir con `LEGAL_VERSION` del backend para el registro.
 */
class LegalDocumentComponent {
    route = inject(ActivatedRoute);
    location = inject(Location);
    legal = inject(LegalService);
    slug = signal(this.route.snapshot.data["slug"] ?? "terminos", ...(ngDevMode ? [{ debugName: "slug" }] : /* istanbul ignore next */ []));
    document = signal(null, ...(ngDevMode ? [{ debugName: "document" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    formatDate = formatLegalDate;
    contactEmail = LEGAL_CONTACT_EMAIL;
    constructor() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.error.set(null);
        this.legal.document(this.slug()).subscribe({
            next: (response) => {
                this.document.set(response.data);
                this.loading.set(false);
            },
            error: () => {
                this.error.set("No encontramos el documento solicitado.");
                this.loading.set(false);
            },
        });
    }
    back() {
        this.location.back();
    }
    print() {
        window.print();
    }
    get counterpart() {
        return this.slug() === "privacidad"
            ? { slug: "terminos", label: "Términos y Condiciones" }
            : { slug: "privacidad", label: "Política de Tratamiento de Datos" };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalDocumentComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: LegalDocumentComponent, isStandalone: true, selector: "app-legal-document", ngImport: i0, template: "<main class=\"legal-page\">\n  <header class=\"legal-topbar\">\n    <a routerLink=\"/\" class=\"legal-brand\" aria-label=\"Nemkit\">\n      <span class=\"legal-brand-mark\"><i class=\"pi pi-box\"></i></span>\n      <span class=\"legal-brand-copy\"><strong>nemkit</strong><small>DOCUMENTOS LEGALES</small></span>\n    </a>\n    <nav class=\"legal-links\" aria-label=\"Documentos legales\">\n      <a\n        routerLink=\"/legal/terminos\"\n        [class.is-active]=\"slug() === 'terminos'\"\n        >T\u00E9rminos</a\n      >\n      <a\n        routerLink=\"/legal/privacidad\"\n        [class.is-active]=\"slug() === 'privacidad'\"\n        >Datos personales</a\n      >\n    </nav>\n  </header>\n\n  <div class=\"legal-shell\">\n    @if (loading()) {\n      <div class=\"legal-loading\" role=\"status\">\n        <i class=\"pi pi-spin pi-spinner\"></i>\n        <span>Cargando documento\u2026</span>\n      </div>\n    } @else if (error()) {\n      <section class=\"legal-error\" role=\"alert\">\n        <i class=\"pi pi-exclamation-circle\"></i>\n        <h1>No pudimos mostrar el documento</h1>\n        <p>{{ error() }}</p>\n        <div class=\"legal-error-actions\">\n          <button type=\"button\" class=\"legal-button\" (click)=\"load()\">\n            <i class=\"pi pi-refresh\"></i> Reintentar\n          </button>\n          <a class=\"legal-button legal-button--ghost\" href=\"mailto:contacto&#64;nemkit.com\">\n            Contactar a NemKit\n          </a>\n        </div>\n      </section>\n    } @else {\n      @if (document(); as doc) {\n      <article class=\"legal-doc\">\n        <div class=\"legal-doc-head\">\n          <div>\n            <p class=\"eyebrow\">DOCUMENTO LEGAL</p>\n            <h1>{{ doc.title }}</h1>\n            <div class=\"legal-meta\">\n              <span><i class=\"pi pi-verified\"></i> Versi\u00F3n {{ doc.version }}</span>\n              <span\n                ><i class=\"pi pi-calendar\"></i> Actualizado el\n                {{ formatDate(doc.updatedAt) }}</span\n              >\n            </div>\n          </div>\n          <div class=\"legal-actions\">\n            <button type=\"button\" class=\"legal-button legal-button--ghost\" (click)=\"print()\">\n              <i class=\"pi pi-print\"></i> Imprimir\n            </button>\n            <button type=\"button\" class=\"legal-button legal-button--ghost\" (click)=\"back()\">\n              <i class=\"pi pi-arrow-left\"></i> Volver\n            </button>\n          </div>\n        </div>\n\n        <p class=\"legal-summary\">{{ doc.summary }}</p>\n\n        @if (doc.notice) {\n          <aside class=\"legal-notice\">\n            <i class=\"pi pi-info-circle\"></i>\n            <p>{{ doc.notice }}</p>\n          </aside>\n        }\n\n        <nav class=\"legal-toc\" aria-label=\"Contenido\">\n          <p class=\"legal-toc-title\">Contenido</p>\n          <ol>\n            @for (section of doc.sections; track section.id) {\n              <li>\n                <a [href]=\"'#' + section.id\">{{ section.title }}</a>\n              </li>\n            }\n          </ol>\n        </nav>\n\n        @for (section of doc.sections; track section.id) {\n          <section class=\"legal-section\" [id]=\"section.id\">\n            <h2>{{ section.title }}</h2>\n            @for (paragraph of section.paragraphs ?? []; track $index) {\n              <p>{{ paragraph }}</p>\n            }\n            @if (section.bullets?.length) {\n              <ul>\n                @for (bullet of section.bullets; track $index) {\n                  <li>{{ bullet }}</li>\n                }\n              </ul>\n            }\n            @for (paragraph of section.paragraphsAfter ?? []; track $index) {\n              <p>{{ paragraph }}</p>\n            }\n          </section>\n        }\n\n        <footer class=\"legal-doc-footer\">\n          <p>\n            \u00BFTienes dudas sobre este documento? Escr\u00EDbenos a\n            <a [href]=\"'mailto:' + contactEmail\">{{ contactEmail }}</a>.\n          </p>\n          <p class=\"legal-fineprint\">\n            Esta versi\u00F3n reemplaza cualquier versi\u00F3n anterior. NemKit puede\n            modificarla en cualquier momento; la versi\u00F3n vigente es la publicada\n            en la plataforma.\n          </p>\n          <a class=\"legal-counterpart\" [routerLink]=\"['/legal', counterpart.slug]\">\n            Leer tambi\u00E9n: {{ counterpart.label }}\n            <i class=\"pi pi-arrow-right\"></i>\n          </a>\n        </footer>\n      </article>\n      }\n    }\n  </div>\n</main>\n", dependencies: [{ kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalDocumentComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-legal-document", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [RouterLink], template: "<main class=\"legal-page\">\n  <header class=\"legal-topbar\">\n    <a routerLink=\"/\" class=\"legal-brand\" aria-label=\"Nemkit\">\n      <span class=\"legal-brand-mark\"><i class=\"pi pi-box\"></i></span>\n      <span class=\"legal-brand-copy\"><strong>nemkit</strong><small>DOCUMENTOS LEGALES</small></span>\n    </a>\n    <nav class=\"legal-links\" aria-label=\"Documentos legales\">\n      <a\n        routerLink=\"/legal/terminos\"\n        [class.is-active]=\"slug() === 'terminos'\"\n        >T\u00E9rminos</a\n      >\n      <a\n        routerLink=\"/legal/privacidad\"\n        [class.is-active]=\"slug() === 'privacidad'\"\n        >Datos personales</a\n      >\n    </nav>\n  </header>\n\n  <div class=\"legal-shell\">\n    @if (loading()) {\n      <div class=\"legal-loading\" role=\"status\">\n        <i class=\"pi pi-spin pi-spinner\"></i>\n        <span>Cargando documento\u2026</span>\n      </div>\n    } @else if (error()) {\n      <section class=\"legal-error\" role=\"alert\">\n        <i class=\"pi pi-exclamation-circle\"></i>\n        <h1>No pudimos mostrar el documento</h1>\n        <p>{{ error() }}</p>\n        <div class=\"legal-error-actions\">\n          <button type=\"button\" class=\"legal-button\" (click)=\"load()\">\n            <i class=\"pi pi-refresh\"></i> Reintentar\n          </button>\n          <a class=\"legal-button legal-button--ghost\" href=\"mailto:contacto&#64;nemkit.com\">\n            Contactar a NemKit\n          </a>\n        </div>\n      </section>\n    } @else {\n      @if (document(); as doc) {\n      <article class=\"legal-doc\">\n        <div class=\"legal-doc-head\">\n          <div>\n            <p class=\"eyebrow\">DOCUMENTO LEGAL</p>\n            <h1>{{ doc.title }}</h1>\n            <div class=\"legal-meta\">\n              <span><i class=\"pi pi-verified\"></i> Versi\u00F3n {{ doc.version }}</span>\n              <span\n                ><i class=\"pi pi-calendar\"></i> Actualizado el\n                {{ formatDate(doc.updatedAt) }}</span\n              >\n            </div>\n          </div>\n          <div class=\"legal-actions\">\n            <button type=\"button\" class=\"legal-button legal-button--ghost\" (click)=\"print()\">\n              <i class=\"pi pi-print\"></i> Imprimir\n            </button>\n            <button type=\"button\" class=\"legal-button legal-button--ghost\" (click)=\"back()\">\n              <i class=\"pi pi-arrow-left\"></i> Volver\n            </button>\n          </div>\n        </div>\n\n        <p class=\"legal-summary\">{{ doc.summary }}</p>\n\n        @if (doc.notice) {\n          <aside class=\"legal-notice\">\n            <i class=\"pi pi-info-circle\"></i>\n            <p>{{ doc.notice }}</p>\n          </aside>\n        }\n\n        <nav class=\"legal-toc\" aria-label=\"Contenido\">\n          <p class=\"legal-toc-title\">Contenido</p>\n          <ol>\n            @for (section of doc.sections; track section.id) {\n              <li>\n                <a [href]=\"'#' + section.id\">{{ section.title }}</a>\n              </li>\n            }\n          </ol>\n        </nav>\n\n        @for (section of doc.sections; track section.id) {\n          <section class=\"legal-section\" [id]=\"section.id\">\n            <h2>{{ section.title }}</h2>\n            @for (paragraph of section.paragraphs ?? []; track $index) {\n              <p>{{ paragraph }}</p>\n            }\n            @if (section.bullets?.length) {\n              <ul>\n                @for (bullet of section.bullets; track $index) {\n                  <li>{{ bullet }}</li>\n                }\n              </ul>\n            }\n            @for (paragraph of section.paragraphsAfter ?? []; track $index) {\n              <p>{{ paragraph }}</p>\n            }\n          </section>\n        }\n\n        <footer class=\"legal-doc-footer\">\n          <p>\n            \u00BFTienes dudas sobre este documento? Escr\u00EDbenos a\n            <a [href]=\"'mailto:' + contactEmail\">{{ contactEmail }}</a>.\n          </p>\n          <p class=\"legal-fineprint\">\n            Esta versi\u00F3n reemplaza cualquier versi\u00F3n anterior. NemKit puede\n            modificarla en cualquier momento; la versi\u00F3n vigente es la publicada\n            en la plataforma.\n          </p>\n          <a class=\"legal-counterpart\" [routerLink]=\"['/legal', counterpart.slug]\">\n            Leer tambi\u00E9n: {{ counterpart.label }}\n            <i class=\"pi pi-arrow-right\"></i>\n          </a>\n        </footer>\n      </article>\n      }\n    }\n  </div>\n</main>\n" }]
        }], ctorParameters: () => [] });

var legalDocument_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    LegalDocumentComponent: LegalDocumentComponent
});

/**
 * Tarjeta reutilizable para que el usuario consulte la versión aceptada y
 * revoque o autorice las comunicaciones comerciales (Ley 1581 de 2012, derecho
 * a revocar la autorización). No modifica la aceptación de los términos.
 */
class LegalConsentCardComponent {
    legal = inject(LegalService);
    notifications = inject(NotificationService);
    consent = signal(null, ...(ngDevMode ? [{ debugName: "consent" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    marketingConsent = false;
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.error.set(null);
        this.legal.consent().subscribe({
            next: (response) => {
                this.consent.set(response.data);
                this.marketingConsent = response.data.marketingConsent;
                this.loading.set(false);
            },
            error: () => {
                this.error.set("No pudimos cargar tus autorizaciones.");
                this.loading.set(false);
            },
        });
    }
    save() {
        this.saving.set(true);
        this.legal.updateMarketingConsent(this.marketingConsent).subscribe({
            next: (response) => {
                this.consent.set(response.data);
                this.marketingConsent = response.data.marketingConsent;
                this.saving.set(false);
                this.notifications.success("Autorización actualizada", response.data.marketingConsent
                    ? "Recibirás novedades y promociones de NemKit."
                    : "No recibirás comunicaciones comerciales.");
            },
            error: () => {
                this.saving.set(false);
                this.notifications.error("No pudimos actualizar la autorización", "Inténtalo de nuevo en unos segundos.");
            },
        });
    }
    get dirty() {
        const current = this.consent();
        return current ? current.marketingConsent !== this.marketingConsent : false;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalConsentCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: LegalConsentCardComponent, isStandalone: true, selector: "app-legal-consent-card", ngImport: i0, template: "<section class=\"panel legal-consent-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">PRIVACIDAD</p>\n      <h3>T\u00E9rminos y datos personales</h3>\n      <p>\n        Revisa la versi\u00F3n de los documentos que aceptaste y administra tus\n        comunicaciones comerciales.\n      </p>\n    </div>\n    <span class=\"section-mark section-mark--gold\">\n      <i class=\"pi pi-verified\"></i>\n    </span>\n  </div>\n\n  @if (loading()) {\n    <p class=\"legal-consent-state\">\n      <i class=\"pi pi-spin pi-spinner\"></i> Cargando tus autorizaciones\u2026\n    </p>\n  } @else if (error()) {\n    <p class=\"legal-consent-state legal-consent-state--error\" role=\"alert\">\n      <i class=\"pi pi-exclamation-circle\"></i> {{ error() }}\n      <button type=\"button\" class=\"text-button\" (click)=\"load()\">Reintentar</button>\n    </p>\n  } @else {\n    @if (consent(); as current) {\n    <div class=\"legal-consent-versions\">\n      <span>\n        T\u00E9rminos y Condiciones\n        <strong>{{ current.termsVersion ?? \"\u2014\" }}</strong>\n      </span>\n      <span>\n        Pol\u00EDtica de datos\n        <strong>{{ current.privacyVersion ?? \"\u2014\" }}</strong>\n      </span>\n      <span>\n        Aceptados el\n        <strong>{{\n          current.consents.termsAndConditions.acceptedAt\n            ? (current.consents.termsAndConditions.acceptedAt | date: \"d MMM y, HH:mm\")\n            : \"\u2014\"\n        }}</strong>\n      </span>\n    </div>\n\n    @if (current.needsAcceptance) {\n      <p class=\"legal-consent-version-warning\">\n        <i class=\"pi pi-info-circle\"></i>\n        Publicamos una versi\u00F3n nueva de los documentos legales. Revisa la\n        versi\u00F3n vigente desde los enlaces de abajo.\n      </p>\n    }\n\n    <label class=\"legal-consent-toggle\">\n      <input\n        type=\"checkbox\"\n        [(ngModel)]=\"marketingConsent\"\n        name=\"marketingConsent\"\n        class=\"legal-consent-input\"\n      />\n      <span>\n        <strong>Comunicaciones comerciales (opcional)</strong>\n        <small>\n          Autorizo recibir promociones, novedades y comunicaciones comerciales de\n          NemKit. Puedo revocarlo en cualquier momento sin afectar mi cuenta.\n        </small>\n      </span>\n    </label>\n\n    <div class=\"legal-consent-footer\">\n      <div class=\"legal-consent-links\">\n        <a routerLink=\"/legal/terminos\">\n          Leer t\u00E9rminos <i class=\"pi pi-arrow-up-right\"></i>\n        </a>\n        <a routerLink=\"/legal/privacidad\">\n          Leer pol\u00EDtica de datos <i class=\"pi pi-arrow-up-right\"></i>\n        </a>\n      </div>\n      <button\n        type=\"button\"\n        class=\"button button-primary\"\n        [disabled]=\"saving() || !dirty\"\n        (click)=\"save()\"\n      >\n        <i\n          [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-check'\"\n        ></i>\n        {{ saving() ? \"Guardando\u2026\" : \"Guardar autorizaci\u00F3n\" }}\n      </button>\n    </div>\n    }\n  }\n</section>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.CheckboxControlValueAccessor, selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "pipe", type: DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LegalConsentCardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-legal-consent-card", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [DatePipe, FormsModule, RouterLink], template: "<section class=\"panel legal-consent-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">PRIVACIDAD</p>\n      <h3>T\u00E9rminos y datos personales</h3>\n      <p>\n        Revisa la versi\u00F3n de los documentos que aceptaste y administra tus\n        comunicaciones comerciales.\n      </p>\n    </div>\n    <span class=\"section-mark section-mark--gold\">\n      <i class=\"pi pi-verified\"></i>\n    </span>\n  </div>\n\n  @if (loading()) {\n    <p class=\"legal-consent-state\">\n      <i class=\"pi pi-spin pi-spinner\"></i> Cargando tus autorizaciones\u2026\n    </p>\n  } @else if (error()) {\n    <p class=\"legal-consent-state legal-consent-state--error\" role=\"alert\">\n      <i class=\"pi pi-exclamation-circle\"></i> {{ error() }}\n      <button type=\"button\" class=\"text-button\" (click)=\"load()\">Reintentar</button>\n    </p>\n  } @else {\n    @if (consent(); as current) {\n    <div class=\"legal-consent-versions\">\n      <span>\n        T\u00E9rminos y Condiciones\n        <strong>{{ current.termsVersion ?? \"\u2014\" }}</strong>\n      </span>\n      <span>\n        Pol\u00EDtica de datos\n        <strong>{{ current.privacyVersion ?? \"\u2014\" }}</strong>\n      </span>\n      <span>\n        Aceptados el\n        <strong>{{\n          current.consents.termsAndConditions.acceptedAt\n            ? (current.consents.termsAndConditions.acceptedAt | date: \"d MMM y, HH:mm\")\n            : \"\u2014\"\n        }}</strong>\n      </span>\n    </div>\n\n    @if (current.needsAcceptance) {\n      <p class=\"legal-consent-version-warning\">\n        <i class=\"pi pi-info-circle\"></i>\n        Publicamos una versi\u00F3n nueva de los documentos legales. Revisa la\n        versi\u00F3n vigente desde los enlaces de abajo.\n      </p>\n    }\n\n    <label class=\"legal-consent-toggle\">\n      <input\n        type=\"checkbox\"\n        [(ngModel)]=\"marketingConsent\"\n        name=\"marketingConsent\"\n        class=\"legal-consent-input\"\n      />\n      <span>\n        <strong>Comunicaciones comerciales (opcional)</strong>\n        <small>\n          Autorizo recibir promociones, novedades y comunicaciones comerciales de\n          NemKit. Puedo revocarlo en cualquier momento sin afectar mi cuenta.\n        </small>\n      </span>\n    </label>\n\n    <div class=\"legal-consent-footer\">\n      <div class=\"legal-consent-links\">\n        <a routerLink=\"/legal/terminos\">\n          Leer t\u00E9rminos <i class=\"pi pi-arrow-up-right\"></i>\n        </a>\n        <a routerLink=\"/legal/privacidad\">\n          Leer pol\u00EDtica de datos <i class=\"pi pi-arrow-up-right\"></i>\n        </a>\n      </div>\n      <button\n        type=\"button\"\n        class=\"button button-primary\"\n        [disabled]=\"saving() || !dirty\"\n        (click)=\"save()\"\n      >\n        <i\n          [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-check'\"\n        ></i>\n        {{ saving() ? \"Guardando\u2026\" : \"Guardar autorizaci\u00F3n\" }}\n      </button>\n    </div>\n    }\n  }\n</section>\n" }]
        }] });

class BackendStatusTagComponent {
    endpoint = inject(BackendEndpointService);
    compact = input(false, ...(ngDevMode ? [{ debugName: "compact" }] : /* istanbul ignore next */ []));
    status = this.endpoint.status;
    label = computed(() => {
        const compact = this.compact();
        switch (this.status()) {
            case 'checking':
                return compact ? '…' : 'Verificando API';
            case 'online':
                if (this.endpoint.isFallback()) {
                    return compact ? 'Secundario' : 'Servidor secundario';
                }
                return compact ? 'Principal' : 'Servidor principal';
            case 'waking':
                return compact ? 'Despertando' : 'Despertando servidor';
            case 'offline':
                return compact ? 'Sin conexión' : 'Sin conexión';
        }
    }, ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    severity = computed(() => {
        switch (this.status()) {
            case 'checking':
                return 'secondary';
            case 'online':
                return 'success';
            case 'waking':
                return 'warn';
            case 'offline':
                return 'danger';
        }
    }, ...(ngDevMode ? [{ debugName: "severity" }] : /* istanbul ignore next */ []));
    icon = computed(() => {
        switch (this.status()) {
            case 'checking':
                return 'pi pi-spin pi-spinner';
            case 'online':
                return 'pi pi-check-circle';
            case 'waking':
                return 'pi pi-clock';
            case 'offline':
                return 'pi pi-times-circle';
        }
    }, ...(ngDevMode ? [{ debugName: "icon" }] : /* istanbul ignore next */ []));
    tooltip = computed(() => {
        switch (this.status()) {
            case 'checking':
                return 'Comprobando conexión con la API';
            case 'waking':
                return 'El servidor secundario está arrancando; el primer request puede tardar hasta 1 minuto';
            case 'offline':
                return 'No se pudo conectar con ningún servidor. Revisa la red e inténtalo de nuevo';
            case 'online':
                return this.endpoint.isFallback()
                    ? 'Servidor secundario en uso'
                    : 'Servidor principal en uso';
        }
    }, ...(ngDevMode ? [{ debugName: "tooltip" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BackendStatusTagComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: BackendStatusTagComponent, isStandalone: true, selector: "app-backend-status-tag", inputs: { compact: { classPropertyName: "compact", publicName: "compact", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "<p-tag\n  [value]=\"label()\"\n  [severity]=\"severity()\"\n  [icon]=\"icon()\"\n  [rounded]=\"true\"\n  [pTooltip]=\"tooltip()\"\n  tooltipPosition=\"bottom\"\n/>\n", dependencies: [{ kind: "ngmodule", type: TagModule }, { kind: "component", type: i1$1.Tag, selector: "p-tag", inputs: ["styleClass", "severity", "value", "icon", "rounded"] }, { kind: "ngmodule", type: TooltipModule }, { kind: "directive", type: i2$1.Tooltip, selector: "[pTooltip]", inputs: ["tooltipPosition", "tooltipEvent", "positionStyle", "tooltipStyleClass", "tooltipZIndex", "escape", "showDelay", "hideDelay", "life", "positionTop", "positionLeft", "autoHide", "fitContent", "hideOnEscape", "showOnEllipsis", "pTooltip", "tooltipDisabled", "tooltipOptions", "appendTo", "ptTooltip", "pTooltipPT", "pTooltipUnstyled"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BackendStatusTagComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-backend-status-tag', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [TagModule, TooltipModule], template: "<p-tag\n  [value]=\"label()\"\n  [severity]=\"severity()\"\n  [icon]=\"icon()\"\n  [rounded]=\"true\"\n  [pTooltip]=\"tooltip()\"\n  tooltipPosition=\"bottom\"\n/>\n" }]
        }], propDecorators: { compact: [{ type: i0.Input, args: [{ isSignal: true, alias: "compact", required: false }] }] } });

/**
 * Iconos del topbar. Solo abren las ventanas compartidas; las ventanas viven en
 * `<app-barcode-overlays>` para escapar del contexto de apilado del topbar.
 */
class BarcodeStatusComponent {
    scanner = inject(BarcodeScannerService);
    camera = inject(BarcodeCameraService);
    tools = inject(BarcodeToolsService);
    state = this.scanner.state;
    cameraSupported = this.camera.supported;
    scannerTitle = computed(() => {
        switch (this.state()) {
            case "active":
                return "Pistola de códigos activa · clic para configurar o probar";
            case "configured":
                return "Pistola configurada sin actividad reciente · clic para probar";
            case "off":
                return "Captura de pistola desactivada · clic para activar";
            default:
                return "Conectar o probar la pistola de códigos";
        }
    }, ...(ngDevMode ? [{ debugName: "scannerTitle" }] : /* istanbul ignore next */ []));
    openConfig() {
        this.tools.openConfig();
    }
    openCamera() {
        this.tools.requestCamera();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeStatusComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: BarcodeStatusComponent, isStandalone: true, selector: "app-barcode-status", ngImport: i0, template: "<div class=\"barcode-status\">\n  <button\n    type=\"button\"\n    class=\"barcode-scanner-trigger barcode-scanner-trigger--{{ state() }}\"\n    [title]=\"scannerTitle()\"\n    [attr.aria-label]=\"scannerTitle()\"\n    (click)=\"openConfig()\"\n  >\n    <i class=\"pi pi-barcode\" aria-hidden=\"true\"></i>\n    <span class=\"barcode-scanner-dot\" aria-hidden=\"true\"></span>\n  </button>\n\n  <button\n    type=\"button\"\n    class=\"icon-button barcode-camera-trigger\"\n    [class.barcode-camera-trigger--unsupported]=\"!cameraSupported()\"\n    [disabled]=\"!cameraSupported()\"\n    [title]=\"cameraSupported() ? 'Escanear con la c\u00E1mara' : 'C\u00E1mara no disponible en este navegador'\"\n    [attr.aria-label]=\"cameraSupported() ? 'Escanear con la c\u00E1mara' : 'C\u00E1mara no disponible en este navegador'\"\n    (click)=\"openCamera()\"\n  >\n    <i class=\"pi pi-camera\" aria-hidden=\"true\"></i>\n  </button>\n</div>\n", styles: [":host{display:inline-flex}.barcode-status{display:inline-flex;align-items:center;gap:5px}.barcode-scanner-trigger{position:relative;display:grid;width:34px;height:34px;place-items:center;padding:0;border:1px solid rgba(30,42,36,.3);border-radius:10px;color:#dce5df;background:#0d1310;cursor:pointer;transition:color .18s,border-color .18s,background .18s}.barcode-scanner-trigger:hover{color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-scanner-trigger:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-scanner-trigger i{font-size:14px}.barcode-scanner-trigger--active{color:#5fa98c;border-color:#1e2a2470;background:#5fa98c21}.barcode-scanner-trigger--configured{color:#f2c46b;border-color:#5fa98c57;background:#f59e0b1f}.barcode-scanner-trigger--off{color:#a6b3ab;background:#0d1310}.barcode-scanner-dot{position:absolute;right:4px;bottom:4px;width:6px;height:6px;border-radius:50%;background:#111a15;box-shadow:0 0 0 1.5px #f3f6f4}.barcode-scanner-trigger--active .barcode-scanner-dot{background:#10b98124}.barcode-scanner-trigger--configured .barcode-scanner-dot{background:#f59e0b24}.barcode-scanner-trigger--off .barcode-scanner-dot{background:#111a15}.barcode-camera-trigger{display:grid;width:34px;height:34px;place-items:center;padding:0;border:1px solid rgba(30,42,36,.3);border-radius:10px;color:#dce5df;background:#0d1310;cursor:pointer;transition:color .18s,border-color .18s,background .18s}.barcode-camera-trigger:hover:not(:disabled){color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-camera-trigger:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-camera-trigger--unsupported{color:#a6b3ab;cursor:not-allowed;background:#0d1310}.barcode-camera-trigger i{font-size:14px}@media(max-width:900px){.barcode-scanner-trigger,.barcode-camera-trigger{width:44px;height:44px}}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeStatusComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-barcode-status", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"barcode-status\">\n  <button\n    type=\"button\"\n    class=\"barcode-scanner-trigger barcode-scanner-trigger--{{ state() }}\"\n    [title]=\"scannerTitle()\"\n    [attr.aria-label]=\"scannerTitle()\"\n    (click)=\"openConfig()\"\n  >\n    <i class=\"pi pi-barcode\" aria-hidden=\"true\"></i>\n    <span class=\"barcode-scanner-dot\" aria-hidden=\"true\"></span>\n  </button>\n\n  <button\n    type=\"button\"\n    class=\"icon-button barcode-camera-trigger\"\n    [class.barcode-camera-trigger--unsupported]=\"!cameraSupported()\"\n    [disabled]=\"!cameraSupported()\"\n    [title]=\"cameraSupported() ? 'Escanear con la c\u00E1mara' : 'C\u00E1mara no disponible en este navegador'\"\n    [attr.aria-label]=\"cameraSupported() ? 'Escanear con la c\u00E1mara' : 'C\u00E1mara no disponible en este navegador'\"\n    (click)=\"openCamera()\"\n  >\n    <i class=\"pi pi-camera\" aria-hidden=\"true\"></i>\n  </button>\n</div>\n", styles: [":host{display:inline-flex}.barcode-status{display:inline-flex;align-items:center;gap:5px}.barcode-scanner-trigger{position:relative;display:grid;width:34px;height:34px;place-items:center;padding:0;border:1px solid rgba(30,42,36,.3);border-radius:10px;color:#dce5df;background:#0d1310;cursor:pointer;transition:color .18s,border-color .18s,background .18s}.barcode-scanner-trigger:hover{color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-scanner-trigger:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-scanner-trigger i{font-size:14px}.barcode-scanner-trigger--active{color:#5fa98c;border-color:#1e2a2470;background:#5fa98c21}.barcode-scanner-trigger--configured{color:#f2c46b;border-color:#5fa98c57;background:#f59e0b1f}.barcode-scanner-trigger--off{color:#a6b3ab;background:#0d1310}.barcode-scanner-dot{position:absolute;right:4px;bottom:4px;width:6px;height:6px;border-radius:50%;background:#111a15;box-shadow:0 0 0 1.5px #f3f6f4}.barcode-scanner-trigger--active .barcode-scanner-dot{background:#10b98124}.barcode-scanner-trigger--configured .barcode-scanner-dot{background:#f59e0b24}.barcode-scanner-trigger--off .barcode-scanner-dot{background:#111a15}.barcode-camera-trigger{display:grid;width:34px;height:34px;place-items:center;padding:0;border:1px solid rgba(30,42,36,.3);border-radius:10px;color:#dce5df;background:#0d1310;cursor:pointer;transition:color .18s,border-color .18s,background .18s}.barcode-camera-trigger:hover:not(:disabled){color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-camera-trigger:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-camera-trigger--unsupported{color:#a6b3ab;cursor:not-allowed;background:#0d1310}.barcode-camera-trigger i{font-size:14px}@media(max-width:900px){.barcode-scanner-trigger,.barcode-camera-trigger{width:44px;height:44px}}\n"] }]
        }] });

class BarcodeCameraBarComponent {
    camera = inject(BarcodeCameraService);
    destroyRef = inject(DestroyRef);
    videoRef = viewChild("video", ...(ngDevMode ? [{ debugName: "videoRef" }] : /* istanbul ignore next */ []));
    label = input("Escanear con cámara", ...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    /** Texto visible junto al icono cuando `withLabel` está activo. */
    text = input("Cámara", ...(ngDevMode ? [{ debugName: "text" }] : /* istanbul ignore next */ []));
    /** Muestra texto junto al icono en vez de un botón solo-icono. */
    withLabel = input(false, ...(ngDevMode ? [{ debugName: "withLabel" }] : /* istanbul ignore next */ []));
    /** Oculta el botón cuando otro componente abre la cámara por nosotros. */
    showTrigger = input(true, ...(ngDevMode ? [{ debugName: "showTrigger" }] : /* istanbul ignore next */ []));
    /** Cambiar el token abre la cámara (usado por el icono del topbar). */
    openToken = 0;
    supported = this.camera.supported;
    open = signal(false, ...(ngDevMode ? [{ debugName: "open" }] : /* istanbul ignore next */ []));
    starting = signal(false, ...(ngDevMode ? [{ debugName: "starting" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    scanned = new EventEmitter();
    stopCamera = null;
    constructor() {
        this.destroyRef.onDestroy(() => this.stop());
    }
    ngOnChanges(changes) {
        const token = changes["openToken"];
        if (token && !token.firstChange && this.openToken > 0)
            this.start();
    }
    start() {
        if (this.open())
            return;
        if (!this.supported()) {
            this.error.set(this.messageFor(new Error("unsupported")));
            this.open.set(true);
            return;
        }
        this.open.set(true);
        this.error.set(null);
        this.starting.set(true);
        setTimeout(() => void this.attach(), 0);
    }
    close() {
        this.stop();
        this.open.set(false);
        this.starting.set(false);
    }
    closeWhenHidden() {
        if (this.open() && document.visibilityState === "hidden")
            this.close();
    }
    async attach(attempt = 0) {
        if (!this.open())
            return;
        const video = this.videoRef()?.nativeElement;
        if (!video) {
            if (attempt < 10)
                setTimeout(() => void this.attach(attempt + 1), 30);
            return;
        }
        try {
            const stop = await this.camera.start(video, (code) => this.onCode(code));
            // Si cerraron el panel mientras se pedía permiso, apagamos de inmediato.
            if (!this.open()) {
                stop();
                return;
            }
            this.stopCamera = stop;
            this.starting.set(false);
        }
        catch (error) {
            this.starting.set(false);
            this.error.set(this.messageFor(error));
        }
    }
    onCode(code) {
        const value = code.trim();
        if (!value)
            return;
        if (typeof navigator !== "undefined" && "vibrate" in navigator) {
            try {
                navigator.vibrate(40);
            }
            catch {
                // Dispositivo sin vibración.
            }
        }
        this.scanned.emit(value);
        this.close();
    }
    stop() {
        this.stopCamera?.();
        this.stopCamera = null;
    }
    messageFor(error) {
        const name = error?.name ?? "";
        if (name === "NotAllowedError" || name === "PermissionDeniedError") {
            return "Permiso de cámara denegado. Habilítalo en el navegador o escribe el código a mano.";
        }
        if (name === "NotFoundError" || name === "DevicesNotFoundError") {
            return "No se encontró una cámara disponible en este dispositivo.";
        }
        if (name === "NotReadableError" || name === "TrackStartError") {
            return "La cámara está siendo usada por otra aplicación. Ciérrala e intenta de nuevo.";
        }
        if (error?.message === "unsupported" || !this.supported()) {
            return "Este navegador no puede leer códigos con la cámara. Usa la pistola o escribe el código a mano.";
        }
        return "No pudimos abrir la cámara. Intenta de nuevo o escribe el código a mano.";
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeCameraBarComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: BarcodeCameraBarComponent, isStandalone: true, selector: "app-barcode-camera-bar", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: false, transformFunction: null }, text: { classPropertyName: "text", publicName: "text", isSignal: true, isRequired: false, transformFunction: null }, withLabel: { classPropertyName: "withLabel", publicName: "withLabel", isSignal: true, isRequired: false, transformFunction: null }, showTrigger: { classPropertyName: "showTrigger", publicName: "showTrigger", isSignal: true, isRequired: false, transformFunction: null }, openToken: { classPropertyName: "openToken", publicName: "openToken", isSignal: false, isRequired: false, transformFunction: null } }, outputs: { scanned: "scanned" }, host: { listeners: { "document:visibilitychange": "closeWhenHidden()" } }, viewQueries: [{ propertyName: "videoRef", first: true, predicate: ["video"], descendants: true, isSignal: true }], usesOnChanges: true, ngImport: i0, template: "@if (showTrigger()) {\n  <button\n    type=\"button\"\n    class=\"icon-button barcode-camera-trigger\"\n    [class.barcode-camera-trigger--labeled]=\"withLabel()\"\n    [class.barcode-camera-trigger--unsupported]=\"!supported()\"\n    [disabled]=\"!supported()\"\n    [title]=\"supported() ? label() : 'C\u00E1mara no disponible en este navegador'\"\n    [attr.aria-label]=\"supported() ? label() : 'C\u00E1mara no disponible en este navegador'\"\n    (click)=\"start()\"\n  >\n    <i class=\"pi pi-camera\" aria-hidden=\"true\"></i>\n    @if (withLabel()) {\n      <span>{{ text() }}</span>\n    }\n  </button>\n}\n\n@if (open()) {\n  <div class=\"dialog-backdrop barcode-camera-backdrop\" (click)=\"close()\">\n    <section\n      class=\"barcode-camera-panel\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-label=\"Escanear c\u00F3digo con la c\u00E1mara\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"barcode-camera-heading\">\n        <div>\n          <p class=\"eyebrow\">LECTOR DE C\u00D3DIGOS</p>\n          <strong>Apunta al c\u00F3digo de barras</strong>\n        </div>\n        <button type=\"button\" class=\"icon-button\" (click)=\"close()\" aria-label=\"Cerrar c\u00E1mara\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <div class=\"barcode-camera-view\">\n        <video #video playsinline muted></video>\n        <div class=\"barcode-camera-frame\" aria-hidden=\"true\"><span></span></div>\n        @if (starting()) {\n          <div class=\"barcode-camera-overlay\">\n            <i class=\"pi pi-spin pi-spinner\"></i><span>Abriendo c\u00E1mara\u2026</span>\n          </div>\n        }\n      </div>\n\n      @if (error(); as message) {\n        <p class=\"barcode-camera-message barcode-camera-message--error\" role=\"alert\">\n          <i class=\"pi pi-exclamation-circle\"></i>{{ message }}\n        </p>\n      } @else {\n        <p class=\"barcode-camera-message\">\n          <i class=\"pi pi-info-circle\"></i> La c\u00E1mara se apaga al detectar el c\u00F3digo.\n        </p>\n      }\n\n      <div class=\"barcode-camera-actions\">\n        <button type=\"button\" class=\"button button-secondary\" (click)=\"close()\">\n          Escribir el c\u00F3digo a mano\n        </button>\n      </div>\n    </section>\n  </div>\n}\n", styles: [":host{display:inline-flex}.barcode-camera-trigger{display:grid;width:34px;height:34px;place-items:center;padding:0;border:1px solid rgba(30,42,36,.3);border-radius:10px;color:#dce5df;background:#0d1310;cursor:pointer;transition:color .18s,border-color .18s,background .18s}.barcode-camera-trigger:hover:not(:disabled){color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-camera-trigger:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-camera-trigger--unsupported{color:#a6b3ab;cursor:not-allowed;background:#0d1310}.barcode-camera-trigger i{font-size:14px}.barcode-camera-trigger--labeled{display:inline-flex;width:auto;height:40px;min-height:40px;align-items:center;justify-content:center;gap:7px;padding:0 11px;border-radius:10px;font:inherit;font-size:11px;font-weight:600;white-space:nowrap}.barcode-camera-trigger--labeled i{font-size:13px}.barcode-camera-backdrop{align-items:center;justify-content:center}.barcode-camera-panel{width:min(430px,calc(100vw - 28px));overflow:hidden;border:1px solid rgba(30,42,36,.28);border-radius:16px;background:#0d1310;box-shadow:0 24px 60px #0000006b}.barcode-camera-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 17px 12px;border-bottom:1px solid rgba(30,42,36,.28)}.barcode-camera-heading .eyebrow{margin:0 0 3px;color:#a6b3ab;font-size:8px;letter-spacing:.7px}.barcode-camera-heading strong{color:#dce5df;font-size:13px;font-weight:650}.barcode-camera-view{position:relative;height:clamp(96px,16vh,150px);overflow:hidden;background:#0a0f0c}.barcode-camera-view video{display:block;width:100%;height:100%;object-fit:cover}.barcode-camera-frame{position:absolute;inset:12px 18px;border:1px solid rgba(255,255,255,.12);border-radius:8px;pointer-events:none}.barcode-camera-frame:before,.barcode-camera-frame:after{position:absolute;width:16px;height:16px;border:2px solid rgba(242,196,107,.32);content:\"\"}.barcode-camera-frame:before{top:-1px;left:-1px;border-right:0;border-bottom:0;border-radius:8px 0 0}.barcode-camera-frame:after{right:-1px;bottom:-1px;border-top:0;border-left:0;border-radius:0 0 8px}.barcode-camera-frame span{position:absolute;top:50%;right:10px;left:10px;height:1px;background:linear-gradient(90deg,transparent,#276650,transparent);box-shadow:0 0 10px #000000a6;animation:barcode-scan-line 2.4s ease-in-out infinite}@keyframes barcode-scan-line{0%,to{transform:translateY(-38px);opacity:.45}50%{transform:translateY(38px);opacity:1}}.barcode-camera-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;color:#f3f6f4;background:#27665073;font-size:10px}.barcode-camera-message{display:flex;align-items:flex-start;gap:7px;margin:0;padding:11px 17px;color:#dce5df;font-size:9px;line-height:1.5}.barcode-camera-message i{margin-top:1px;color:#a6b3ab;font-size:10px}.barcode-camera-message--error,.barcode-camera-message--error i{color:#f08a7e}.barcode-camera-actions{display:flex;justify-content:flex-end;padding:0 17px 16px}@media(max-width:900px){.barcode-camera-trigger{width:44px;height:44px}.barcode-camera-trigger--labeled{width:auto;height:44px;padding:0 12px}}@media(max-width:640px){.barcode-camera-backdrop{align-items:flex-end;padding:0}.barcode-camera-panel{width:100%;padding-bottom:env(safe-area-inset-bottom);border-radius:20px 20px 0 0}.barcode-camera-view{height:clamp(110px,20vh,170px)}.barcode-camera-actions .button{min-height:46px;flex:1}}@media(prefers-reduced-motion:reduce){.barcode-camera-frame span{animation:none}}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeCameraBarComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-barcode-camera-bar", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (showTrigger()) {\n  <button\n    type=\"button\"\n    class=\"icon-button barcode-camera-trigger\"\n    [class.barcode-camera-trigger--labeled]=\"withLabel()\"\n    [class.barcode-camera-trigger--unsupported]=\"!supported()\"\n    [disabled]=\"!supported()\"\n    [title]=\"supported() ? label() : 'C\u00E1mara no disponible en este navegador'\"\n    [attr.aria-label]=\"supported() ? label() : 'C\u00E1mara no disponible en este navegador'\"\n    (click)=\"start()\"\n  >\n    <i class=\"pi pi-camera\" aria-hidden=\"true\"></i>\n    @if (withLabel()) {\n      <span>{{ text() }}</span>\n    }\n  </button>\n}\n\n@if (open()) {\n  <div class=\"dialog-backdrop barcode-camera-backdrop\" (click)=\"close()\">\n    <section\n      class=\"barcode-camera-panel\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-label=\"Escanear c\u00F3digo con la c\u00E1mara\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"barcode-camera-heading\">\n        <div>\n          <p class=\"eyebrow\">LECTOR DE C\u00D3DIGOS</p>\n          <strong>Apunta al c\u00F3digo de barras</strong>\n        </div>\n        <button type=\"button\" class=\"icon-button\" (click)=\"close()\" aria-label=\"Cerrar c\u00E1mara\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <div class=\"barcode-camera-view\">\n        <video #video playsinline muted></video>\n        <div class=\"barcode-camera-frame\" aria-hidden=\"true\"><span></span></div>\n        @if (starting()) {\n          <div class=\"barcode-camera-overlay\">\n            <i class=\"pi pi-spin pi-spinner\"></i><span>Abriendo c\u00E1mara\u2026</span>\n          </div>\n        }\n      </div>\n\n      @if (error(); as message) {\n        <p class=\"barcode-camera-message barcode-camera-message--error\" role=\"alert\">\n          <i class=\"pi pi-exclamation-circle\"></i>{{ message }}\n        </p>\n      } @else {\n        <p class=\"barcode-camera-message\">\n          <i class=\"pi pi-info-circle\"></i> La c\u00E1mara se apaga al detectar el c\u00F3digo.\n        </p>\n      }\n\n      <div class=\"barcode-camera-actions\">\n        <button type=\"button\" class=\"button button-secondary\" (click)=\"close()\">\n          Escribir el c\u00F3digo a mano\n        </button>\n      </div>\n    </section>\n  </div>\n}\n", styles: [":host{display:inline-flex}.barcode-camera-trigger{display:grid;width:34px;height:34px;place-items:center;padding:0;border:1px solid rgba(30,42,36,.3);border-radius:10px;color:#dce5df;background:#0d1310;cursor:pointer;transition:color .18s,border-color .18s,background .18s}.barcode-camera-trigger:hover:not(:disabled){color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-camera-trigger:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-camera-trigger--unsupported{color:#a6b3ab;cursor:not-allowed;background:#0d1310}.barcode-camera-trigger i{font-size:14px}.barcode-camera-trigger--labeled{display:inline-flex;width:auto;height:40px;min-height:40px;align-items:center;justify-content:center;gap:7px;padding:0 11px;border-radius:10px;font:inherit;font-size:11px;font-weight:600;white-space:nowrap}.barcode-camera-trigger--labeled i{font-size:13px}.barcode-camera-backdrop{align-items:center;justify-content:center}.barcode-camera-panel{width:min(430px,calc(100vw - 28px));overflow:hidden;border:1px solid rgba(30,42,36,.28);border-radius:16px;background:#0d1310;box-shadow:0 24px 60px #0000006b}.barcode-camera-heading{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:15px 17px 12px;border-bottom:1px solid rgba(30,42,36,.28)}.barcode-camera-heading .eyebrow{margin:0 0 3px;color:#a6b3ab;font-size:8px;letter-spacing:.7px}.barcode-camera-heading strong{color:#dce5df;font-size:13px;font-weight:650}.barcode-camera-view{position:relative;height:clamp(96px,16vh,150px);overflow:hidden;background:#0a0f0c}.barcode-camera-view video{display:block;width:100%;height:100%;object-fit:cover}.barcode-camera-frame{position:absolute;inset:12px 18px;border:1px solid rgba(255,255,255,.12);border-radius:8px;pointer-events:none}.barcode-camera-frame:before,.barcode-camera-frame:after{position:absolute;width:16px;height:16px;border:2px solid rgba(242,196,107,.32);content:\"\"}.barcode-camera-frame:before{top:-1px;left:-1px;border-right:0;border-bottom:0;border-radius:8px 0 0}.barcode-camera-frame:after{right:-1px;bottom:-1px;border-top:0;border-left:0;border-radius:0 0 8px}.barcode-camera-frame span{position:absolute;top:50%;right:10px;left:10px;height:1px;background:linear-gradient(90deg,transparent,#276650,transparent);box-shadow:0 0 10px #000000a6;animation:barcode-scan-line 2.4s ease-in-out infinite}@keyframes barcode-scan-line{0%,to{transform:translateY(-38px);opacity:.45}50%{transform:translateY(38px);opacity:1}}.barcode-camera-overlay{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;gap:8px;color:#f3f6f4;background:#27665073;font-size:10px}.barcode-camera-message{display:flex;align-items:flex-start;gap:7px;margin:0;padding:11px 17px;color:#dce5df;font-size:9px;line-height:1.5}.barcode-camera-message i{margin-top:1px;color:#a6b3ab;font-size:10px}.barcode-camera-message--error,.barcode-camera-message--error i{color:#f08a7e}.barcode-camera-actions{display:flex;justify-content:flex-end;padding:0 17px 16px}@media(max-width:900px){.barcode-camera-trigger{width:44px;height:44px}.barcode-camera-trigger--labeled{width:auto;height:44px;padding:0 12px}}@media(max-width:640px){.barcode-camera-backdrop{align-items:flex-end;padding:0}.barcode-camera-panel{width:100%;padding-bottom:env(safe-area-inset-bottom);border-radius:20px 20px 0 0}.barcode-camera-view{height:clamp(110px,20vh,170px)}.barcode-camera-actions .button{min-height:46px;flex:1}}@media(prefers-reduced-motion:reduce){.barcode-camera-frame span{animation:none}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { videoRef: [{ type: i0.ViewChild, args: ["video", { isSignal: true }] }], label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: false }] }], text: [{ type: i0.Input, args: [{ isSignal: true, alias: "text", required: false }] }], withLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "withLabel", required: false }] }], showTrigger: [{ type: i0.Input, args: [{ isSignal: true, alias: "showTrigger", required: false }] }], openToken: [{
                type: Input
            }], scanned: [{
                type: Output
            }], closeWhenHidden: [{
                type: HostListener,
                args: ["document:visibilitychange"]
            }] } });

class BarcodeConfigDialogComponent {
    configService = inject(BarcodeConfigService);
    scannerService = inject(BarcodeScannerService);
    destroyRef = inject(DestroyRef);
    visible = false;
    visibleChange = new EventEmitter();
    config = this.configService.config;
    sensitivities = BARCODE_SENSITIVITIES;
    sensitivity = computed(() => this.configService.sensitivity(), ...(ngDevMode ? [{ debugName: "sensitivity" }] : /* istanbul ignore next */ []));
    testCode = signal(null, ...(ngDevMode ? [{ debugName: "testCode" }] : /* istanbul ignore next */ []));
    statusLabel = computed(() => {
        switch (this.scannerService.state()) {
            case "active":
                return "Pistola activa · escaneo detectado hace poco";
            case "configured":
                return "Configurada · sin actividad reciente";
            case "off":
                return "Captura global desactivada";
            default:
                return "Sin actividad todavía";
        }
    }, ...(ngDevMode ? [{ debugName: "statusLabel" }] : /* istanbul ignore next */ []));
    statusTone = computed(() => this.scannerService.state(), ...(ngDevMode ? [{ debugName: "statusTone" }] : /* istanbul ignore next */ []));
    constructor() {
        this.scannerService.scans$
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe((scan) => {
            if (this.visible)
                this.testCode.set(scan.code);
        });
    }
    ngOnChanges(changes) {
        if (!changes["visible"])
            return;
        // Mientras el diálogo está abierto, la prueba no ejecuta acciones de la página.
        this.scannerService.setDispatchSuspended(this.visible);
        if (!this.visible)
            this.testCode.set(null);
    }
    ngOnDestroy() {
        this.scannerService.setDispatchSuspended(false);
    }
    update(patch) {
        this.configService.update(patch);
    }
    updateTerminator(value) {
        this.update({ terminator: value });
    }
    setSensitivity(value) {
        this.configService.applySensitivity(value);
    }
    reset() {
        this.configService.reset();
        this.testCode.set(null);
    }
    close() {
        this.visibleChange.emit(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeConfigDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: BarcodeConfigDialogComponent, isStandalone: true, selector: "app-barcode-config-dialog", inputs: { visible: "visible" }, outputs: { visibleChange: "visibleChange" }, usesOnChanges: true, ngImport: i0, template: "@if (visible) {\n  <div class=\"dialog-backdrop\" (click)=\"close()\">\n    <section\n      class=\"form-dialog barcode-config-dialog\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"barcode-config-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">LECTOR DE C\u00D3DIGOS</p>\n          <h2 id=\"barcode-config-title\">Pistola de c\u00F3digos</h2>\n        </div>\n        <button type=\"button\" class=\"icon-button\" (click)=\"close()\" aria-label=\"Cerrar configuraci\u00F3n\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <div class=\"barcode-config-body\">\n        <div class=\"barcode-config-status barcode-config-status--{{ statusTone() }}\">\n          <span class=\"barcode-config-dot\" aria-hidden=\"true\"></span>\n          <span>{{ statusLabel() }}</span>\n        </div>\n\n        <div class=\"barcode-config-test\" [class.barcode-config-test--ok]=\"testCode()\">\n          <i class=\"pi\" [class.pi-check-circle]=\"testCode()\" [class.pi-barcode]=\"!testCode()\" aria-hidden=\"true\"></i>\n          @if (testCode(); as code) {\n            <span>C\u00F3digo detectado: <strong>{{ code }}</strong></span>\n          } @else {\n            <span>Escanea un c\u00F3digo aqu\u00ED para probar la conexi\u00F3n.</span>\n          }\n        </div>\n\n        <ol class=\"barcode-config-steps\">\n          <li>Conecta la pistola por USB o empareja el Bluetooth en el sistema.</li>\n          <li>Config\u00FArala en <strong>modo teclado (HID)</strong>, no en modo serial/COM.</li>\n          <li>Escanea desde cualquier pantalla: no necesitas hacer clic en un campo.</li>\n        </ol>\n\n        <label class=\"barcode-config-toggle\">\n          <input\n            type=\"checkbox\"\n            [ngModel]=\"config().enabled\"\n            (ngModelChange)=\"update({ enabled: $event })\"\n          />\n          <span>\n            <strong>Captura global activa</strong>\n            <small>Detecta la pistola aunque el foco est\u00E9 en otro campo.</small>\n          </span>\n        </label>\n\n        <div class=\"barcode-config-grid\">\n          <label class=\"form-field\">\n            <span>Sensibilidad</span>\n            <select [ngModel]=\"sensitivity()\" (ngModelChange)=\"setSensitivity($event)\">\n              @for (preset of sensitivities; track preset.value) {\n                <option [value]=\"preset.value\">{{ preset.label }}</option>\n              }\n            </select>\n          </label>\n\n          <label class=\"form-field\">\n            <span>Terminador</span>\n            <select [ngModel]=\"config().terminator\" (ngModelChange)=\"updateTerminator($event)\">\n              <option value=\"any\">Enter o Tab</option>\n              <option value=\"enter\">Solo Enter</option>\n              <option value=\"tab\">Solo Tab</option>\n            </select>\n          </label>\n\n          <label class=\"form-field\">\n            <span>Prefijo (opcional)</span>\n            <input\n              [ngModel]=\"config().prefix\"\n              (ngModelChange)=\"update({ prefix: $event })\"\n              maxlength=\"16\"\n              placeholder=\"Ej. ]C1\"\n              data-barcode-ignore\n            />\n          </label>\n\n          <label class=\"form-field\">\n            <span>Sufijo (opcional)</span>\n            <input\n              [ngModel]=\"config().suffix\"\n              (ngModelChange)=\"update({ suffix: $event })\"\n              maxlength=\"16\"\n              placeholder=\"Ej. \\r\\n\"\n              data-barcode-ignore\n            />\n          </label>\n        </div>\n\n        <div class=\"barcode-config-checks\">\n          <label class=\"barcode-config-toggle barcode-config-toggle--compact\">\n            <input type=\"checkbox\" [ngModel]=\"config().beep\" (ngModelChange)=\"update({ beep: $event })\" />\n            <span><strong>Sonido al escanear</strong><small>Tono corto de confirmaci\u00F3n.</small></span>\n          </label>\n          <label class=\"barcode-config-toggle barcode-config-toggle--compact\">\n            <input type=\"checkbox\" [ngModel]=\"config().vibrate\" (ngModelChange)=\"update({ vibrate: $event })\" />\n            <span><strong>Vibraci\u00F3n</strong><small>En m\u00F3viles compatibles.</small></span>\n          </label>\n        </div>\n\n        <p class=\"barcode-config-note\">\n          <i class=\"pi pi-info-circle\"></i>\n          El navegador no puede detectar si la pistola est\u00E1 encendida; el estado verde aparece al primer escaneo.\n        </p>\n\n        <div class=\"barcode-config-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"reset()\">\n            <i class=\"pi pi-refresh\"></i> Restablecer\n          </button>\n          <button type=\"button\" class=\"button button-primary\" (click)=\"close()\">\n            <i class=\"pi pi-check\"></i> Listo\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n", styles: [".barcode-config-dialog{width:min(560px,calc(100vw - 32px))}.barcode-config-body{display:grid;gap:13px;padding:0 21px 21px}.barcode-config-status{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid rgba(30,42,36,.28);border-radius:9px;color:#dce5df;background:#0d1310;font-size:9px;font-weight:600}.barcode-config-dot{width:8px;height:8px;border-radius:50%;background:#111a15;box-shadow:0 0 0 3px #00000057}.barcode-config-status--active{color:#5fa98c;background:#5fa98c21;border-color:#1e2a245c}.barcode-config-status--active .barcode-config-dot{background:#10b98124;box-shadow:0 0 0 3px #2766504f}.barcode-config-status--configured .barcode-config-dot{background:#276650;box-shadow:0 0 0 3px #00000057}.barcode-config-status--off .barcode-config-dot{background:#111a15}.barcode-config-test{display:flex;align-items:center;gap:8px;min-height:44px;padding:11px 13px;border:1px dashed rgba(30,42,36,.38);border-radius:10px;color:#a6b3ab;background:#0d1310;font-size:9px}.barcode-config-test i{color:#a6b3ab;font-size:13px}.barcode-config-test--ok{border-color:#1e2a2475;color:#5fa98c;background:#0d1310}.barcode-config-test--ok i{color:#5fd39b}.barcode-config-test strong{font-weight:700;letter-spacing:.4px}.barcode-config-steps{display:grid;gap:5px;margin:0;padding-left:18px;color:#dce5df;font-size:9px;line-height:1.55}.barcode-config-steps strong{color:#dce5df;font-weight:650}.barcode-config-toggle{display:flex;align-items:flex-start;gap:9px;padding:11px 12px;border:1px solid rgba(30,42,36,.28);border-radius:10px;background:#0d1310;cursor:pointer}.barcode-config-toggle input{width:15px;height:15px;margin-top:1px;accent-color:#DCE5DF}.barcode-config-toggle span{display:flex;flex-direction:column;gap:2px}.barcode-config-toggle strong{color:#dce5df;font-size:9px;font-weight:650}.barcode-config-toggle small{color:#a6b3ab;font-size:8px}.barcode-config-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.barcode-config-grid .form-field{gap:5px;font-size:8px}.barcode-config-grid .form-field input,.barcode-config-grid .form-field select{min-height:36px;padding:8px 9px;font-size:10px}.barcode-config-checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.barcode-config-toggle--compact{padding:9px 10px}.barcode-config-note{display:flex;align-items:flex-start;gap:6px;margin:0;color:#a6b3ab;font-size:8px;line-height:1.5}.barcode-config-note i{margin-top:1px;color:#5fa98c;font-size:9px}.barcode-config-actions{display:flex;justify-content:flex-end;gap:8px;padding-top:3px}@media(max-width:640px){.barcode-config-dialog{width:100%}.barcode-config-body{padding:0 18px calc(20px + env(safe-area-inset-bottom))}.barcode-config-grid,.barcode-config-checks{grid-template-columns:1fr}.barcode-config-grid .form-field input,.barcode-config-grid .form-field select{min-height:46px;font-size:15px}.barcode-config-actions .button{min-height:46px;flex:1}}\n"], dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.CheckboxControlValueAccessor, selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeConfigDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-barcode-config-dialog", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (visible) {\n  <div class=\"dialog-backdrop\" (click)=\"close()\">\n    <section\n      class=\"form-dialog barcode-config-dialog\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"barcode-config-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">LECTOR DE C\u00D3DIGOS</p>\n          <h2 id=\"barcode-config-title\">Pistola de c\u00F3digos</h2>\n        </div>\n        <button type=\"button\" class=\"icon-button\" (click)=\"close()\" aria-label=\"Cerrar configuraci\u00F3n\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <div class=\"barcode-config-body\">\n        <div class=\"barcode-config-status barcode-config-status--{{ statusTone() }}\">\n          <span class=\"barcode-config-dot\" aria-hidden=\"true\"></span>\n          <span>{{ statusLabel() }}</span>\n        </div>\n\n        <div class=\"barcode-config-test\" [class.barcode-config-test--ok]=\"testCode()\">\n          <i class=\"pi\" [class.pi-check-circle]=\"testCode()\" [class.pi-barcode]=\"!testCode()\" aria-hidden=\"true\"></i>\n          @if (testCode(); as code) {\n            <span>C\u00F3digo detectado: <strong>{{ code }}</strong></span>\n          } @else {\n            <span>Escanea un c\u00F3digo aqu\u00ED para probar la conexi\u00F3n.</span>\n          }\n        </div>\n\n        <ol class=\"barcode-config-steps\">\n          <li>Conecta la pistola por USB o empareja el Bluetooth en el sistema.</li>\n          <li>Config\u00FArala en <strong>modo teclado (HID)</strong>, no en modo serial/COM.</li>\n          <li>Escanea desde cualquier pantalla: no necesitas hacer clic en un campo.</li>\n        </ol>\n\n        <label class=\"barcode-config-toggle\">\n          <input\n            type=\"checkbox\"\n            [ngModel]=\"config().enabled\"\n            (ngModelChange)=\"update({ enabled: $event })\"\n          />\n          <span>\n            <strong>Captura global activa</strong>\n            <small>Detecta la pistola aunque el foco est\u00E9 en otro campo.</small>\n          </span>\n        </label>\n\n        <div class=\"barcode-config-grid\">\n          <label class=\"form-field\">\n            <span>Sensibilidad</span>\n            <select [ngModel]=\"sensitivity()\" (ngModelChange)=\"setSensitivity($event)\">\n              @for (preset of sensitivities; track preset.value) {\n                <option [value]=\"preset.value\">{{ preset.label }}</option>\n              }\n            </select>\n          </label>\n\n          <label class=\"form-field\">\n            <span>Terminador</span>\n            <select [ngModel]=\"config().terminator\" (ngModelChange)=\"updateTerminator($event)\">\n              <option value=\"any\">Enter o Tab</option>\n              <option value=\"enter\">Solo Enter</option>\n              <option value=\"tab\">Solo Tab</option>\n            </select>\n          </label>\n\n          <label class=\"form-field\">\n            <span>Prefijo (opcional)</span>\n            <input\n              [ngModel]=\"config().prefix\"\n              (ngModelChange)=\"update({ prefix: $event })\"\n              maxlength=\"16\"\n              placeholder=\"Ej. ]C1\"\n              data-barcode-ignore\n            />\n          </label>\n\n          <label class=\"form-field\">\n            <span>Sufijo (opcional)</span>\n            <input\n              [ngModel]=\"config().suffix\"\n              (ngModelChange)=\"update({ suffix: $event })\"\n              maxlength=\"16\"\n              placeholder=\"Ej. \\r\\n\"\n              data-barcode-ignore\n            />\n          </label>\n        </div>\n\n        <div class=\"barcode-config-checks\">\n          <label class=\"barcode-config-toggle barcode-config-toggle--compact\">\n            <input type=\"checkbox\" [ngModel]=\"config().beep\" (ngModelChange)=\"update({ beep: $event })\" />\n            <span><strong>Sonido al escanear</strong><small>Tono corto de confirmaci\u00F3n.</small></span>\n          </label>\n          <label class=\"barcode-config-toggle barcode-config-toggle--compact\">\n            <input type=\"checkbox\" [ngModel]=\"config().vibrate\" (ngModelChange)=\"update({ vibrate: $event })\" />\n            <span><strong>Vibraci\u00F3n</strong><small>En m\u00F3viles compatibles.</small></span>\n          </label>\n        </div>\n\n        <p class=\"barcode-config-note\">\n          <i class=\"pi pi-info-circle\"></i>\n          El navegador no puede detectar si la pistola est\u00E1 encendida; el estado verde aparece al primer escaneo.\n        </p>\n\n        <div class=\"barcode-config-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"reset()\">\n            <i class=\"pi pi-refresh\"></i> Restablecer\n          </button>\n          <button type=\"button\" class=\"button button-primary\" (click)=\"close()\">\n            <i class=\"pi pi-check\"></i> Listo\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n", styles: [".barcode-config-dialog{width:min(560px,calc(100vw - 32px))}.barcode-config-body{display:grid;gap:13px;padding:0 21px 21px}.barcode-config-status{display:inline-flex;align-items:center;gap:7px;padding:8px 11px;border:1px solid rgba(30,42,36,.28);border-radius:9px;color:#dce5df;background:#0d1310;font-size:9px;font-weight:600}.barcode-config-dot{width:8px;height:8px;border-radius:50%;background:#111a15;box-shadow:0 0 0 3px #00000057}.barcode-config-status--active{color:#5fa98c;background:#5fa98c21;border-color:#1e2a245c}.barcode-config-status--active .barcode-config-dot{background:#10b98124;box-shadow:0 0 0 3px #2766504f}.barcode-config-status--configured .barcode-config-dot{background:#276650;box-shadow:0 0 0 3px #00000057}.barcode-config-status--off .barcode-config-dot{background:#111a15}.barcode-config-test{display:flex;align-items:center;gap:8px;min-height:44px;padding:11px 13px;border:1px dashed rgba(30,42,36,.38);border-radius:10px;color:#a6b3ab;background:#0d1310;font-size:9px}.barcode-config-test i{color:#a6b3ab;font-size:13px}.barcode-config-test--ok{border-color:#1e2a2475;color:#5fa98c;background:#0d1310}.barcode-config-test--ok i{color:#5fd39b}.barcode-config-test strong{font-weight:700;letter-spacing:.4px}.barcode-config-steps{display:grid;gap:5px;margin:0;padding-left:18px;color:#dce5df;font-size:9px;line-height:1.55}.barcode-config-steps strong{color:#dce5df;font-weight:650}.barcode-config-toggle{display:flex;align-items:flex-start;gap:9px;padding:11px 12px;border:1px solid rgba(30,42,36,.28);border-radius:10px;background:#0d1310;cursor:pointer}.barcode-config-toggle input{width:15px;height:15px;margin-top:1px;accent-color:#DCE5DF}.barcode-config-toggle span{display:flex;flex-direction:column;gap:2px}.barcode-config-toggle strong{color:#dce5df;font-size:9px;font-weight:650}.barcode-config-toggle small{color:#a6b3ab;font-size:8px}.barcode-config-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.barcode-config-grid .form-field{gap:5px;font-size:8px}.barcode-config-grid .form-field input,.barcode-config-grid .form-field select{min-height:36px;padding:8px 9px;font-size:10px}.barcode-config-checks{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:9px}.barcode-config-toggle--compact{padding:9px 10px}.barcode-config-note{display:flex;align-items:flex-start;gap:6px;margin:0;color:#a6b3ab;font-size:8px;line-height:1.5}.barcode-config-note i{margin-top:1px;color:#5fa98c;font-size:9px}.barcode-config-actions{display:flex;justify-content:flex-end;gap:8px;padding-top:3px}@media(max-width:640px){.barcode-config-dialog{width:100%}.barcode-config-body{padding:0 18px calc(20px + env(safe-area-inset-bottom))}.barcode-config-grid,.barcode-config-checks{grid-template-columns:1fr}.barcode-config-grid .form-field input,.barcode-config-grid .form-field select{min-height:46px;font-size:15px}.barcode-config-actions .button{min-height:46px;flex:1}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { visible: [{
                type: Input
            }], visibleChange: [{
                type: Output
            }] } });

/**
 * Ventanas compartidas de escaneo. Se montan en la raíz del shell (no dentro
 * del topbar) para que la cámara y el diálogo queden por encima de la barra
 * móvil y de cualquier otro contexto de apilado.
 */
class BarcodeOverlaysComponent {
    dispatcher = inject(BarcodeDispatcherService);
    notifications = inject(NotificationService);
    tools = inject(BarcodeToolsService);
    /** La cámara del header entrega el código al contexto activo. */
    onCameraScanned(code) {
        const handled = this.dispatcher.dispatch({
            code,
            source: "camera",
            at: Date.now(),
        });
        if (!handled) {
            this.notifications.info("Código escaneado", `${code} · abre la pantalla donde quieras usarlo.`);
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeOverlaysComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: BarcodeOverlaysComponent, isStandalone: true, selector: "app-barcode-overlays", ngImport: i0, template: "<app-barcode-camera-bar\n  [showTrigger]=\"false\"\n  [openToken]=\"tools.cameraToken()\"\n  label=\"Escanear con la c\u00E1mara\"\n  (scanned)=\"onCameraScanned($event)\"\n/>\n\n<app-barcode-config-dialog\n  [visible]=\"tools.configOpen()\"\n  (visibleChange)=\"tools.setConfigOpen($event)\"\n/>\n", dependencies: [{ kind: "component", type: BarcodeCameraBarComponent, selector: "app-barcode-camera-bar", inputs: ["label", "text", "withLabel", "showTrigger", "openToken"], outputs: ["scanned"] }, { kind: "component", type: BarcodeConfigDialogComponent, selector: "app-barcode-config-dialog", inputs: ["visible"], outputs: ["visibleChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeOverlaysComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-barcode-overlays", standalone: true, imports: [BarcodeCameraBarComponent, BarcodeConfigDialogComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<app-barcode-camera-bar\n  [showTrigger]=\"false\"\n  [openToken]=\"tools.cameraToken()\"\n  label=\"Escanear con la c\u00E1mara\"\n  (scanned)=\"onCameraScanned($event)\"\n/>\n\n<app-barcode-config-dialog\n  [visible]=\"tools.configOpen()\"\n  (visibleChange)=\"tools.setConfigOpen($event)\"\n/>\n" }]
        }] });

const STORAGE_KEY = "nemkit.barcode.banner.v1";
/**
 * Aviso descartable que hace visible el escaneo (pistola o cámara). Aparece una
 * sola vez por navegador y desaparece cuando el escáner ya está en uso.
 */
class BarcodeDiscoveryBannerComponent {
    scanner = inject(BarcodeScannerService);
    tools = inject(BarcodeToolsService);
    dismissed = signal(this.readDismissed(), ...(ngDevMode ? [{ debugName: "dismissed" }] : /* istanbul ignore next */ []));
    /** El banner sobra si la pistola ya está activa o configurada. */
    scannerReady = computed(() => {
        const state = this.scanner.state();
        return state === "active" || state === "configured";
    }, ...(ngDevMode ? [{ debugName: "scannerReady" }] : /* istanbul ignore next */ []));
    visible = computed(() => !this.dismissed() && !this.scannerReady(), ...(ngDevMode ? [{ debugName: "visible" }] : /* istanbul ignore next */ []));
    testCamera() {
        this.tools.requestCamera();
    }
    openConfig() {
        this.tools.openConfig();
    }
    dismiss() {
        this.dismissed.set(true);
        try {
            localStorage.setItem(STORAGE_KEY, "dismissed");
        }
        catch {
            // Almacenamiento no disponible (modo privado): se oculta solo en memoria.
        }
    }
    readDismissed() {
        try {
            return localStorage.getItem(STORAGE_KEY) === "dismissed";
        }
        catch {
            return false;
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeDiscoveryBannerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: BarcodeDiscoveryBannerComponent, isStandalone: true, selector: "app-barcode-discovery-banner", ngImport: i0, template: "@if (visible()) {\n  <section class=\"barcode-discovery\" role=\"region\" aria-label=\"Escaneo con pistola o c\u00E1mara\">\n    <span class=\"barcode-discovery__icon\" aria-hidden=\"true\"><i class=\"pi pi-barcode\"></i></span>\n    <div class=\"barcode-discovery__copy\">\n      <strong>Escanea con pistola o c\u00E1mara</strong>\n      <span>Funciona en Ventas, Compras, Productos y Movimientos.</span>\n    </div>\n    <div class=\"barcode-discovery__actions\">\n      <button type=\"button\" class=\"button button-primary button-small\" (click)=\"testCamera()\">\n        <i class=\"pi pi-camera\"></i> Probar c\u00E1mara\n      </button>\n      <button type=\"button\" class=\"button button-secondary button-small\" (click)=\"openConfig()\">\n        <i class=\"pi pi-sliders-h\"></i> Configurar pistola\n      </button>\n      <button\n        type=\"button\"\n        class=\"button button-secondary button-small barcode-discovery__dismiss\"\n        (click)=\"dismiss()\"\n        aria-label=\"Cerrar aviso de escaneo\"\n      >\n        Entendido\n      </button>\n    </div>\n  </section>\n}\n", styles: [":host{display:block}.barcode-discovery{display:flex;align-items:center;gap:14px;margin:0 42px 4px;padding:12px 16px;border:1px solid var(--deploy-primary-50, rgba(95, 169, 140, .35));border-radius:14px;background:linear-gradient(180deg,#0d1310,#0d1310);box-shadow:var(--deploy-shadow-sm, 0 4px 18px rgba(0, 0, 0, .22))}.barcode-discovery__icon{display:inline-flex;width:34px;height:34px;flex:0 0 34px;align-items:center;justify-content:center;border-radius:10px;background:#276650;color:#f3f6f4;font-size:15px}.barcode-discovery__copy{display:flex;min-width:0;flex:1 1 auto;flex-direction:column;gap:2px}.barcode-discovery__copy strong{color:#f3f6f4;font-size:13px;font-weight:650;letter-spacing:-.2px}.barcode-discovery__copy span{color:#dce5df;font-size:11px}.barcode-discovery__actions{display:flex;flex:0 0 auto;align-items:center;gap:8px}.barcode-discovery__dismiss{color:#dce5df}@media(max-width:900px){.barcode-discovery{margin:0 16px 4px;gap:10px;padding:10px 12px}.barcode-discovery__copy span,.barcode-discovery__actions .button-secondary{display:none}.barcode-discovery__copy strong{font-size:12px}.barcode-discovery__actions .button-small{min-height:32px;padding:0 10px}}@media(max-width:560px){.barcode-discovery{flex-wrap:nowrap}.barcode-discovery__actions .button-primary{display:none}}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeDiscoveryBannerComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-barcode-discovery-banner", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (visible()) {\n  <section class=\"barcode-discovery\" role=\"region\" aria-label=\"Escaneo con pistola o c\u00E1mara\">\n    <span class=\"barcode-discovery__icon\" aria-hidden=\"true\"><i class=\"pi pi-barcode\"></i></span>\n    <div class=\"barcode-discovery__copy\">\n      <strong>Escanea con pistola o c\u00E1mara</strong>\n      <span>Funciona en Ventas, Compras, Productos y Movimientos.</span>\n    </div>\n    <div class=\"barcode-discovery__actions\">\n      <button type=\"button\" class=\"button button-primary button-small\" (click)=\"testCamera()\">\n        <i class=\"pi pi-camera\"></i> Probar c\u00E1mara\n      </button>\n      <button type=\"button\" class=\"button button-secondary button-small\" (click)=\"openConfig()\">\n        <i class=\"pi pi-sliders-h\"></i> Configurar pistola\n      </button>\n      <button\n        type=\"button\"\n        class=\"button button-secondary button-small barcode-discovery__dismiss\"\n        (click)=\"dismiss()\"\n        aria-label=\"Cerrar aviso de escaneo\"\n      >\n        Entendido\n      </button>\n    </div>\n  </section>\n}\n", styles: [":host{display:block}.barcode-discovery{display:flex;align-items:center;gap:14px;margin:0 42px 4px;padding:12px 16px;border:1px solid var(--deploy-primary-50, rgba(95, 169, 140, .35));border-radius:14px;background:linear-gradient(180deg,#0d1310,#0d1310);box-shadow:var(--deploy-shadow-sm, 0 4px 18px rgba(0, 0, 0, .22))}.barcode-discovery__icon{display:inline-flex;width:34px;height:34px;flex:0 0 34px;align-items:center;justify-content:center;border-radius:10px;background:#276650;color:#f3f6f4;font-size:15px}.barcode-discovery__copy{display:flex;min-width:0;flex:1 1 auto;flex-direction:column;gap:2px}.barcode-discovery__copy strong{color:#f3f6f4;font-size:13px;font-weight:650;letter-spacing:-.2px}.barcode-discovery__copy span{color:#dce5df;font-size:11px}.barcode-discovery__actions{display:flex;flex:0 0 auto;align-items:center;gap:8px}.barcode-discovery__dismiss{color:#dce5df}@media(max-width:900px){.barcode-discovery{margin:0 16px 4px;gap:10px;padding:10px 12px}.barcode-discovery__copy span,.barcode-discovery__actions .button-secondary{display:none}.barcode-discovery__copy strong{font-size:12px}.barcode-discovery__actions .button-small{min-height:32px;padding:0 10px}}@media(max-width:560px){.barcode-discovery{flex-wrap:nowrap}.barcode-discovery__actions .button-primary{display:none}}\n"] }]
        }] });

class ApplicationShellComponent {
    store = inject(AuthStore);
    router = inject(Router);
    limits = inject(LimitsService);
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    product = inject(FOUNDATION_CONFIG).product;
    navItems = input.required(...(ngDevMode ? [{ debugName: "navItems" }] : /* istanbul ignore next */ []));
    mobilePaths = input([], ...(ngDevMode ? [{ debugName: "mobilePaths" }] : /* istanbul ignore next */ []));
    showAlerts = input(false, ...(ngDevMode ? [{ debugName: "showAlerts" }] : /* istanbul ignore next */ []));
    alertCount = input(0, ...(ngDevMode ? [{ debugName: "alertCount" }] : /* istanbul ignore next */ []));
    dashboardPath = input("/dashboard", ...(ngDevMode ? [{ debugName: "dashboardPath" }] : /* istanbul ignore next */ []));
    alertsPath = input("/alerts", ...(ngDevMode ? [{ debugName: "alertsPath" }] : /* istanbul ignore next */ []));
    profilePath = input("/profile", ...(ngDevMode ? [{ debugName: "profilePath" }] : /* istanbul ignore next */ []));
    reportPath = input("", ...(ngDevMode ? [{ debugName: "reportPath" }] : /* istanbul ignore next */ []));
    showBarcodeTools = input(true, ...(ngDevMode ? [{ debugName: "showBarcodeTools" }] : /* istanbul ignore next */ []));
    workspaceLabel = input("PLATAFORMA", ...(ngDevMode ? [{ debugName: "workspaceLabel" }] : /* istanbul ignore next */ []));
    sidebarOpen = signal(false, ...(ngDevMode ? [{ debugName: "sidebarOpen" }] : /* istanbul ignore next */ []));
    currentUrl = toSignal(this.router.events.pipe(filter((event) => event instanceof NavigationEnd), map((event) => event.urlAfterRedirects)), { initialValue: this.router.url });
    user = this.store.user;
    company = this.store.company;
    today = new Date();
    mobileNavItems = computed(() => {
        const paths = this.mobilePaths().length
            ? this.mobilePaths()
            : this.navItems().map((item) => item.path);
        return this.navItems().filter((item) => paths.includes(item.path)).slice(0, 4);
    }, ...(ngDevMode ? [{ debugName: "mobileNavItems" }] : /* istanbul ignore next */ []));
    currentPage = computed(() => {
        const segments = (this.currentUrl() ?? "").split("/").filter(Boolean);
        const last = segments[segments.length - 1] ?? "";
        if (last === "profile")
            return "Mi perfil";
        if (last === "feedback")
            return "Reportar un problema";
        if (last === "feedback-inbox")
            return "Reportes de usuarios";
        return this.navItems().find((item) => item.path.endsWith(last))?.label ?? "Resumen";
    }, ...(ngDevMode ? [{ debugName: "currentPage" }] : /* istanbul ignore next */ []));
    currentRoleLabel = computed(() => {
        const role = (this.currentUrl() ?? "").split("/").filter(Boolean)[0]?.toUpperCase();
        return this.product.roleLabels[role ?? ""] ?? "Usuario";
    }, ...(ngDevMode ? [{ debugName: "currentRoleLabel" }] : /* istanbul ignore next */ []));
    effectiveReportPath = computed(() => {
        if (this.reportPath())
            return this.reportPath();
        const rolePath = this.dashboardPath().split("/").filter(Boolean)[0];
        return rolePath ? `/${rolePath}/feedback` : "/foundation/feedback";
    }, ...(ngDevMode ? [{ debugName: "effectiveReportPath" }] : /* istanbul ignore next */ []));
    toggleSidebar() {
        this.sidebarOpen.update((isOpen) => !isOpen);
    }
    closeSidebar() {
        this.sidebarOpen.set(false);
    }
    closeSidebarWithEscape() {
        if (this.sidebarOpen())
            this.closeSidebar();
    }
    logout() {
        const loginPath = this.store.loginPath();
        const endpoint = this.store.sessionType() === "employee"
            ? "/foundation/auth/employees/logout"
            : "/foundation/auth/users/logout";
        // Revoca la sesión en el backend antes de limpiar el estado local. Si la
        // llamada falla (sin red, token vencido) el finalize limpia igualmente.
        this.api
            .post(endpoint, {}, this.silent)
            .pipe(finalize(() => {
            this.limits.clear();
            this.store.clear();
            this.router.navigateByUrl(loginPath);
        }))
            .subscribe({ error: () => undefined });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ApplicationShellComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ApplicationShellComponent, isStandalone: true, selector: "app-application-shell", inputs: { navItems: { classPropertyName: "navItems", publicName: "navItems", isSignal: true, isRequired: true, transformFunction: null }, mobilePaths: { classPropertyName: "mobilePaths", publicName: "mobilePaths", isSignal: true, isRequired: false, transformFunction: null }, showAlerts: { classPropertyName: "showAlerts", publicName: "showAlerts", isSignal: true, isRequired: false, transformFunction: null }, alertCount: { classPropertyName: "alertCount", publicName: "alertCount", isSignal: true, isRequired: false, transformFunction: null }, dashboardPath: { classPropertyName: "dashboardPath", publicName: "dashboardPath", isSignal: true, isRequired: false, transformFunction: null }, alertsPath: { classPropertyName: "alertsPath", publicName: "alertsPath", isSignal: true, isRequired: false, transformFunction: null }, profilePath: { classPropertyName: "profilePath", publicName: "profilePath", isSignal: true, isRequired: false, transformFunction: null }, reportPath: { classPropertyName: "reportPath", publicName: "reportPath", isSignal: true, isRequired: false, transformFunction: null }, showBarcodeTools: { classPropertyName: "showBarcodeTools", publicName: "showBarcodeTools", isSignal: true, isRequired: false, transformFunction: null }, workspaceLabel: { classPropertyName: "workspaceLabel", publicName: "workspaceLabel", isSignal: true, isRequired: false, transformFunction: null } }, host: { listeners: { "document:keydown.escape": "closeSidebarWithEscape()" } }, ngImport: i0, template: "<div class=\"app-shell\">\n  <a class=\"skip-link\" href=\"#main-content\">Saltar al contenido</a>\n  @if (sidebarOpen()) {\n    <button\n      class=\"sidebar-backdrop\"\n      aria-label=\"Cerrar men\u00FA\"\n      (click)=\"closeSidebar()\"\n    ></button>\n  }\n\n  <aside\n    id=\"app-sidebar\"\n    class=\"sidebar\"\n    aria-label=\"Navegaci\u00F3n principal\"\n    [class.sidebar--open]=\"sidebarOpen()\"\n  >\n    <a [routerLink]=\"dashboardPath()\" class=\"brand\" (click)=\"closeSidebar()\">\n      <span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span>\n      <span class=\"brand-copy\"\n        ><strong>{{ company()?.name || \"nemkit\" }}</strong><small>{{ workspaceLabel() }}</small></span\n      >\n    </a>\n\n    <div class=\"workspace-label\">ESPACIO DE TRABAJO</div>\n    <nav class=\"side-nav\" aria-label=\"Men\u00FA de la aplicaci\u00F3n\">\n      @for (item of navItems(); track item.path) {\n        <a\n          [routerLink]=\"item.path\"\n          routerLinkActive=\"nav-link--active\"\n          ariaCurrentWhenActive=\"page\"\n          [routerLinkActiveOptions]=\"{ exact: item.path === dashboardPath() }\"\n          class=\"nav-link\"\n          (click)=\"closeSidebar()\"\n        >\n          <i [class]=\"item.icon\"></i><span>{{ item.label }}</span>\n          @if (showAlerts() && item.path.endsWith(\"/alerts\") && alertCount()) {\n            <span class=\"nav-count\">{{ alertCount() > 99 ? \"99+\" : alertCount() }}</span>\n          }\n        </a>\n      }\n    </nav>\n\n    <div class=\"sidebar-bottom\">\n      <a\n        [routerLink]=\"effectiveReportPath()\"\n        routerLinkActive=\"report-link--active\"\n        class=\"report-link\"\n        aria-label=\"Reportar un problema\"\n        (click)=\"closeSidebar()\"\n      >\n        <i class=\"pi pi-flag\"></i><span>Reportar un problema</span>\n      </a>\n      <div class=\"user-row\">\n        <a\n          [routerLink]=\"profilePath()\"\n          class=\"user-profile-link\"\n          aria-label=\"Ver y editar mi perfil\"\n          (click)=\"closeSidebar()\"\n        >\n          <span class=\"avatar\">{{\n            (user()?.fullName || user()?.email || \"U\").slice(0, 1).toUpperCase()\n          }}</span>\n          <span class=\"user-copy\"\n            ><strong>{{ user()?.fullName || \"Mi cuenta\" }}</strong\n            ><small>Mi perfil \u00B7 {{ user()?.email }}</small></span\n          >\n        </a>\n        <button\n          class=\"icon-button logout-button\"\n          title=\"Cerrar sesi\u00F3n\"\n          aria-label=\"Cerrar sesi\u00F3n\"\n          (click)=\"logout()\"\n        >\n          <i class=\"pi pi-sign-out\"></i>\n        </button>\n      </div>\n      <app-backend-status-tag />\n    </div>\n  </aside>\n\n  <main class=\"main-area\" id=\"main-content\" tabindex=\"-1\">\n    <header class=\"topbar\">\n      <button\n        class=\"icon-button mobile-menu\"\n        [attr.aria-label]=\"sidebarOpen() ? 'Cerrar men\u00FA' : 'Abrir men\u00FA'\"\n        [attr.aria-expanded]=\"sidebarOpen()\"\n        aria-controls=\"app-sidebar\"\n        (click)=\"toggleSidebar()\"\n      >\n        <i class=\"pi pi-bars\"></i>\n      </button>\n      <div class=\"breadcrumb\">\n        <span>{{ workspaceLabel() }}</span><i class=\"pi pi-angle-right\"></i\n        ><strong>{{ currentPage() }}</strong>\n        <span class=\"role-context-badge\" [attr.aria-label]=\"'Rol activo: ' + currentRoleLabel()\">{{ currentRoleLabel() }}</span>\n      </div>\n      <div class=\"topbar-actions\">\n        @if (showBarcodeTools()) {\n          <app-barcode-status />\n        }\n        <span class=\"today-label\"\n          ><i class=\"pi pi-calendar\"></i>\n          {{ today | date: \"EEEE, d MMMM\" }}</span\n        >\n        @if (showAlerts()) {\n          <a [routerLink]=\"alertsPath()\" class=\"alert-bell\" [attr.aria-label]=\"alertCount() ? alertCount() + ' alertas de stock' : 'Alertas de stock'\" title=\"Alertas de stock\">\n            <i class=\"pi pi-bell\"></i>\n            @if (alertCount()) { <span>{{ alertCount() > 99 ? \"99+\" : alertCount() }}</span> }\n          </a>\n        }\n        <a\n          [routerLink]=\"profilePath()\"\n          class=\"topbar-avatar\"\n          title=\"Mi perfil\"\n          aria-label=\"Ver y editar mi perfil\"\n        >\n          {{\n            (user()?.fullName || user()?.email || \"U\").slice(0, 1).toUpperCase()\n          }}\n        </a>\n      </div>\n    </header>\n    @if (showBarcodeTools()) {\n      <app-barcode-discovery-banner />\n    }\n    <section class=\"page-content\"><router-outlet /></section>\n    <footer class=\"page-footer\">\n      <span>\u00A9 2026 Nemkit</span\n      ><span>Gesti\u00F3n clara. Decisiones seguras.</span>\n    </footer>\n  </main>\n\n  @if (showBarcodeTools()) {\n    <app-barcode-overlays />\n  }\n\n  <nav class=\"mobile-tab-bar\" [style.--mobile-nav-count]=\"mobileNavItems().length\" aria-label=\"Navegaci\u00F3n principal\">\n    @for (item of mobileNavItems(); track item.path) {\n      <a\n        [routerLink]=\"item.path\"\n        routerLinkActive=\"mobile-tab--active\"\n        ariaCurrentWhenActive=\"page\"\n        [routerLinkActiveOptions]=\"{ exact: item.path === dashboardPath() }\"\n        [attr.aria-label]=\"item.label\"\n        (click)=\"closeSidebar()\"\n      >\n        <i [class]=\"item.icon\" aria-hidden=\"true\"></i>\n        <span>{{ item.label }}</span>\n      </a>\n    }\n  </nav>\n</div>\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: RouterOutlet, selector: "router-outlet", inputs: ["name", "routerOutletData"], outputs: ["activate", "deactivate", "attach", "detach"], exportAs: ["outlet"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "directive", type: RouterLinkActive, selector: "[routerLinkActive]", inputs: ["routerLinkActiveOptions", "ariaCurrentWhenActive", "routerLinkActive"], outputs: ["isActiveChange"], exportAs: ["routerLinkActive"] }, { kind: "component", type: BackendStatusTagComponent, selector: "app-backend-status-tag", inputs: ["compact"] }, { kind: "component", type: BarcodeStatusComponent, selector: "app-barcode-status" }, { kind: "component", type: BarcodeOverlaysComponent, selector: "app-barcode-overlays" }, { kind: "component", type: BarcodeDiscoveryBannerComponent, selector: "app-barcode-discovery-banner" }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ApplicationShellComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-application-shell", standalone: true, imports: [
                        CommonModule,
                        RouterOutlet,
                        RouterLink,
                        RouterLinkActive,
                        BackendStatusTagComponent,
                        BarcodeStatusComponent,
                        BarcodeOverlaysComponent,
                        BarcodeDiscoveryBannerComponent,
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"app-shell\">\n  <a class=\"skip-link\" href=\"#main-content\">Saltar al contenido</a>\n  @if (sidebarOpen()) {\n    <button\n      class=\"sidebar-backdrop\"\n      aria-label=\"Cerrar men\u00FA\"\n      (click)=\"closeSidebar()\"\n    ></button>\n  }\n\n  <aside\n    id=\"app-sidebar\"\n    class=\"sidebar\"\n    aria-label=\"Navegaci\u00F3n principal\"\n    [class.sidebar--open]=\"sidebarOpen()\"\n  >\n    <a [routerLink]=\"dashboardPath()\" class=\"brand\" (click)=\"closeSidebar()\">\n      <span class=\"brand-mark\">\n        <img\n          [src]=\"product.brandMark\"\n          alt=\"\"\n          aria-hidden=\"true\"\n        />\n      </span>\n      <span class=\"brand-copy\"\n        ><strong>{{ company()?.name || \"nemkit\" }}</strong><small>{{ workspaceLabel() }}</small></span\n      >\n    </a>\n\n    <div class=\"workspace-label\">ESPACIO DE TRABAJO</div>\n    <nav class=\"side-nav\" aria-label=\"Men\u00FA de la aplicaci\u00F3n\">\n      @for (item of navItems(); track item.path) {\n        <a\n          [routerLink]=\"item.path\"\n          routerLinkActive=\"nav-link--active\"\n          ariaCurrentWhenActive=\"page\"\n          [routerLinkActiveOptions]=\"{ exact: item.path === dashboardPath() }\"\n          class=\"nav-link\"\n          (click)=\"closeSidebar()\"\n        >\n          <i [class]=\"item.icon\"></i><span>{{ item.label }}</span>\n          @if (showAlerts() && item.path.endsWith(\"/alerts\") && alertCount()) {\n            <span class=\"nav-count\">{{ alertCount() > 99 ? \"99+\" : alertCount() }}</span>\n          }\n        </a>\n      }\n    </nav>\n\n    <div class=\"sidebar-bottom\">\n      <a\n        [routerLink]=\"effectiveReportPath()\"\n        routerLinkActive=\"report-link--active\"\n        class=\"report-link\"\n        aria-label=\"Reportar un problema\"\n        (click)=\"closeSidebar()\"\n      >\n        <i class=\"pi pi-flag\"></i><span>Reportar un problema</span>\n      </a>\n      <div class=\"user-row\">\n        <a\n          [routerLink]=\"profilePath()\"\n          class=\"user-profile-link\"\n          aria-label=\"Ver y editar mi perfil\"\n          (click)=\"closeSidebar()\"\n        >\n          <span class=\"avatar\">{{\n            (user()?.fullName || user()?.email || \"U\").slice(0, 1).toUpperCase()\n          }}</span>\n          <span class=\"user-copy\"\n            ><strong>{{ user()?.fullName || \"Mi cuenta\" }}</strong\n            ><small>Mi perfil \u00B7 {{ user()?.email }}</small></span\n          >\n        </a>\n        <button\n          class=\"icon-button logout-button\"\n          title=\"Cerrar sesi\u00F3n\"\n          aria-label=\"Cerrar sesi\u00F3n\"\n          (click)=\"logout()\"\n        >\n          <i class=\"pi pi-sign-out\"></i>\n        </button>\n      </div>\n      <app-backend-status-tag />\n    </div>\n  </aside>\n\n  <main class=\"main-area\" id=\"main-content\" tabindex=\"-1\">\n    <header class=\"topbar\">\n      <button\n        class=\"icon-button mobile-menu\"\n        [attr.aria-label]=\"sidebarOpen() ? 'Cerrar men\u00FA' : 'Abrir men\u00FA'\"\n        [attr.aria-expanded]=\"sidebarOpen()\"\n        aria-controls=\"app-sidebar\"\n        (click)=\"toggleSidebar()\"\n      >\n        <i class=\"pi pi-bars\"></i>\n      </button>\n      <div class=\"breadcrumb\">\n        <span>{{ workspaceLabel() }}</span><i class=\"pi pi-angle-right\"></i\n        ><strong>{{ currentPage() }}</strong>\n        <span class=\"role-context-badge\" [attr.aria-label]=\"'Rol activo: ' + currentRoleLabel()\">{{ currentRoleLabel() }}</span>\n      </div>\n      <div class=\"topbar-actions\">\n        @if (showBarcodeTools()) {\n          <app-barcode-status />\n        }\n        <span class=\"today-label\"\n          ><i class=\"pi pi-calendar\"></i>\n          {{ today | date: \"EEEE, d MMMM\" }}</span\n        >\n        @if (showAlerts()) {\n          <a [routerLink]=\"alertsPath()\" class=\"alert-bell\" [attr.aria-label]=\"alertCount() ? alertCount() + ' alertas de stock' : 'Alertas de stock'\" title=\"Alertas de stock\">\n            <i class=\"pi pi-bell\"></i>\n            @if (alertCount()) { <span>{{ alertCount() > 99 ? \"99+\" : alertCount() }}</span> }\n          </a>\n        }\n        <a\n          [routerLink]=\"profilePath()\"\n          class=\"topbar-avatar\"\n          title=\"Mi perfil\"\n          aria-label=\"Ver y editar mi perfil\"\n        >\n          {{\n            (user()?.fullName || user()?.email || \"U\").slice(0, 1).toUpperCase()\n          }}\n        </a>\n      </div>\n    </header>\n    @if (showBarcodeTools()) {\n      <app-barcode-discovery-banner />\n    }\n    <section class=\"page-content\"><router-outlet /></section>\n    <footer class=\"page-footer\">\n      <span>\u00A9 2026 Nemkit</span\n      ><span>Gesti\u00F3n clara. Decisiones seguras.</span>\n    </footer>\n  </main>\n\n  @if (showBarcodeTools()) {\n    <app-barcode-overlays />\n  }\n\n  <nav class=\"mobile-tab-bar\" [style.--mobile-nav-count]=\"mobileNavItems().length\" aria-label=\"Navegaci\u00F3n principal\">\n    @for (item of mobileNavItems(); track item.path) {\n      <a\n        [routerLink]=\"item.path\"\n        routerLinkActive=\"mobile-tab--active\"\n        ariaCurrentWhenActive=\"page\"\n        [routerLinkActiveOptions]=\"{ exact: item.path === dashboardPath() }\"\n        [attr.aria-label]=\"item.label\"\n        (click)=\"closeSidebar()\"\n      >\n        <i [class]=\"item.icon\" aria-hidden=\"true\"></i>\n        <span>{{ item.label }}</span>\n      </a>\n    }\n  </nav>\n</div>\n" }]
        }], propDecorators: { navItems: [{ type: i0.Input, args: [{ isSignal: true, alias: "navItems", required: true }] }], mobilePaths: [{ type: i0.Input, args: [{ isSignal: true, alias: "mobilePaths", required: false }] }], showAlerts: [{ type: i0.Input, args: [{ isSignal: true, alias: "showAlerts", required: false }] }], alertCount: [{ type: i0.Input, args: [{ isSignal: true, alias: "alertCount", required: false }] }], dashboardPath: [{ type: i0.Input, args: [{ isSignal: true, alias: "dashboardPath", required: false }] }], alertsPath: [{ type: i0.Input, args: [{ isSignal: true, alias: "alertsPath", required: false }] }], profilePath: [{ type: i0.Input, args: [{ isSignal: true, alias: "profilePath", required: false }] }], reportPath: [{ type: i0.Input, args: [{ isSignal: true, alias: "reportPath", required: false }] }], showBarcodeTools: [{ type: i0.Input, args: [{ isSignal: true, alias: "showBarcodeTools", required: false }] }], workspaceLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "workspaceLabel", required: false }] }], closeSidebarWithEscape: [{
                type: HostListener,
                args: ["document:keydown.escape"]
            }] } });

/**
 * Guard EXCLUSIVO del super administrador. A diferencia de `roleGuard`, NO deja
 * pasar a un ADMIN de empresa: el espacio de plataforma es solo para SUPERADMIN.
 * - Sin sesión → /login.
 * - Con sesión pero sin rol SUPERADMIN → a su propio home.
 */
const superadminGuard = () => {
    const store = inject(AuthStore);
    const router = inject(Router);
    if (!store.isLoggedIn()) {
        router.navigateByUrl(store.loginPath());
        return false;
    }
    const roles = store.user()?.roles ?? [];
    if (!roles.includes("SUPERADMIN")) {
        router.navigateByUrl(inject(RoleHomeService).homeForRoles(roles));
        return false;
    }
    return true;
};

/**
 * Shell del super administrador de plataforma. Menú propio de operación de la
 * plataforma (usuarios, empresas, logs, reportes), sin las vistas de inventario.
 */
class SuperadminShellComponent {
    navItems = [
        { path: "/superadmin/dashboard", label: "Resumen", icon: "pi pi-chart-pie" },
        { path: "/superadmin/users", label: "Usuarios del sistema", icon: "pi pi-users" },
        { path: "/superadmin/employees", label: "Empleados", icon: "pi pi-id-card" },
        { path: "/superadmin/companies", label: "Empresas", icon: "pi pi-building" },
        { path: "/superadmin/payments", label: "Pagos", icon: "pi pi-credit-card" },
        { path: "/superadmin/feedback-inbox", label: "Reportes de usuarios", icon: "pi pi-inbox" },
        { path: "/superadmin/security", label: "Seguridad de acceso", icon: "pi pi-shield" },
    ];
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminShellComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: SuperadminShellComponent, isStandalone: true, selector: "app-superadmin-shell", ngImport: i0, template: "<app-application-shell\n    [navItems]=\"navItems\"\n    [dashboardPath]=\"'/superadmin/dashboard'\"\n    [profilePath]=\"'/superadmin/profile'\"\n    [reportPath]=\"'/superadmin/feedback'\"\n    [showAlerts]=\"false\"\n    [showBarcodeTools]=\"false\"\n    [mobilePaths]=\"['/superadmin/dashboard', '/superadmin/users', '/superadmin/employees', '/superadmin/companies', '/superadmin/payments', '/superadmin/feedback-inbox', '/superadmin/security']\"\n    workspaceLabel=\"PLATAFORMA\"\n  />\n", dependencies: [{ kind: "component", type: ApplicationShellComponent, selector: "app-application-shell", inputs: ["navItems", "mobilePaths", "showAlerts", "alertCount", "dashboardPath", "alertsPath", "profilePath", "reportPath", "showBarcodeTools", "workspaceLabel"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminShellComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-shell", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [ApplicationShellComponent], template: "<app-application-shell\n    [navItems]=\"navItems\"\n    [dashboardPath]=\"'/superadmin/dashboard'\"\n    [profilePath]=\"'/superadmin/profile'\"\n    [reportPath]=\"'/superadmin/feedback'\"\n    [showAlerts]=\"false\"\n    [showBarcodeTools]=\"false\"\n    [mobilePaths]=\"['/superadmin/dashboard', '/superadmin/users', '/superadmin/employees', '/superadmin/companies', '/superadmin/payments', '/superadmin/feedback-inbox', '/superadmin/security']\"\n    workspaceLabel=\"PLATAFORMA\"\n  />\n" }]
        }] });

const foundationProfileRoutes = [
    {
        path: "profile",
        loadComponent: () => Promise.resolve().then(function () { return profile_component; }).then((module) => module.ProfileComponent),
    },
];

const platformRoutes = [
    {
        path: "superadmin",
        canActivate: [superadminGuard],
        component: SuperadminShellComponent,
        children: [
            { path: "", redirectTo: "dashboard", pathMatch: "full" },
            {
                path: "dashboard",
                loadComponent: () => Promise.resolve().then(function () { return superadminDashboard_component; }).then((m) => m.SuperadminDashboardComponent),
            },
            {
                path: "users",
                loadComponent: () => Promise.resolve().then(function () { return superadminUsers_component; }).then((m) => m.SuperadminUsersComponent),
            },
            {
                path: "employees",
                loadComponent: () => Promise.resolve().then(function () { return superadminEmployees_component; }).then((m) => m.SuperadminEmployeesComponent),
            },
            {
                path: "users/:id",
                loadComponent: () => Promise.resolve().then(function () { return superadminUserDetail_component; }).then((m) => m.SuperadminUserDetailComponent),
            },
            {
                path: "companies",
                loadComponent: () => Promise.resolve().then(function () { return superadminCompanies_component; }).then((m) => m.SuperadminCompaniesComponent),
            },
            {
                path: "companies/:id",
                loadComponent: () => Promise.resolve().then(function () { return superadminCompanyDetail_component; }).then((m) => m.SuperadminCompanyDetailComponent),
            },
            {
                path: "payments",
                loadComponent: () => Promise.resolve().then(function () { return superadminPayments_component; }).then((m) => m.SuperadminPaymentsComponent),
            },
            {
                path: "feedback-inbox",
                loadComponent: () => Promise.resolve().then(function () { return feedbackInbox_component; }).then((m) => m.FeedbackInboxComponent),
            },
            {
                path: "security",
                loadComponent: () => Promise.resolve().then(function () { return superadminSecurity_component; }).then((m) => m.SuperadminSecurityComponent),
            },
            ...foundationProfileRoutes,
            ...foundationFeedbackRoutes,
        ],
    },
];

/** Cliente de los endpoints de plataforma (solo super admin). */
class PlatformService {
    api = inject(ApiService);
    overview() {
        return this.api.get("/foundation/sys/overview");
    }
    listUsers(params) {
        return this.api.get("/foundation/sys/users", params);
    }
    getUser(id) {
        return this.api.get(`/foundation/sys/users/${id}`);
    }
    listCompanies(params) {
        return this.api.get("/foundation/sys/companies", params);
    }
    getCompany(id) {
        return this.api.get(`/foundation/sys/companies/${id}`);
    }
    listEmployees(params) {
        return this.api.get("/foundation/sys/employees", params);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlatformService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlatformService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlatformService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

class SuperadminDashboardComponent {
    platform = inject(PlatformService);
    data = signal(null, ...(ngDevMode ? [{ debugName: "data" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.platform.overview().subscribe({
            next: (response) => {
                this.data.set(response.data);
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
    }
    roleLabel(role) {
        const labels = {
            admin: "Administrador",
            cashier: "Cajero",
            seller: "Vendedor",
            courier: "Domiciliario",
        };
        return labels[role] ?? role;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminDashboardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminDashboardComponent, isStandalone: true, selector: "app-superadmin-dashboard", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA</p>\n    <h1>Resumen</h1>\n    <p class=\"heading-subtitle\">Empresas, equipos y actividad de soporte en toda la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando resumen\u2026</span>\n  </div>\n} @else if (data()) {\n  @if (data(); as overview) {\n  <div class=\"spatial-window\">\n  <div class=\"spatial-dashboard-layout\">\n  <div class=\"spatial-dashboard-main\">\n  <section class=\"platform-overview-grid spatial-grid\" aria-label=\"Indicadores de plataforma\">\n    <a routerLink=\"/superadmin/companies\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.companies }}</strong>\n      <span>Empresas</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.total }}</strong>\n      <span>Empleados no eliminados</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--success\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-check-circle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.active }}</strong>\n      <span>Empleados activos</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--warning\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-pause-circle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.inactive }}</strong>\n      <span>Empleados inactivos</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--muted\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-folder\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.archived }}</strong>\n      <span>Empleados archivados</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--muted\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-trash\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.deleted }}</strong>\n      <span>Bajas l\u00F3gicas</span>\n    </a>\n    <a routerLink=\"/superadmin/users\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.users }}</strong>\n      <span>Cuentas de plataforma</span>\n    </a>\n    <a routerLink=\"/superadmin/feedback-inbox\" class=\"platform-overview-card spatial-card platform-overview-card--warning\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-inbox\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.feedback.open }}</strong>\n      <span>Reportes abiertos</span>\n    </a>\n    <a routerLink=\"/superadmin/feedback-inbox\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-flag\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.feedback.total }}</strong>\n      <span>Reportes recibidos</span>\n    </a>\n  </section>\n\n  <section class=\"panel platform-role-panel\">\n    <div class=\"section-heading\">\n      <div>\n        <p class=\"eyebrow\">EQUIPO DE LA PLATAFORMA</p>\n        <h2>Empleados por cargo</h2>\n        <p>Distribuci\u00F3n actual por rol, incluyendo empleados activos e inactivos.</p>\n      </div>\n      <a class=\"button button-secondary button-small\" routerLink=\"/superadmin/employees\">\n        Ver empleados\n        <i class=\"pi pi-arrow-right\" aria-hidden=\"true\"></i>\n      </a>\n    </div>\n\n    @if (overview.employees.byRole.length) {\n      <div class=\"table-scroll\">\n        <table class=\"inventory-table\">\n          <thead>\n            <tr>\n              <th scope=\"col\">CARGO</th>\n              <th scope=\"col\">TOTAL</th>\n              <th scope=\"col\">ACTIVOS</th>\n              <th scope=\"col\">INACTIVOS</th>\n              <th scope=\"col\">ARCHIVADOS</th>\n            </tr>\n          </thead>\n          <tbody>\n            @for (role of overview.employees.byRole; track role.role) {\n              <tr>\n                <td data-label=\"Cargo\"><strong>{{ roleLabel(role.role) }}</strong></td>\n                <td data-label=\"Total\">{{ role.total }}</td>\n                <td data-label=\"Activos\">{{ role.active }}</td>\n                <td data-label=\"Inactivos\">{{ role.inactive }}</td>\n                <td data-label=\"Archivados\">{{ role.archived }}</td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    } @else {\n      <div class=\"empty-state\">\n        <span class=\"empty-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n        <strong>A\u00FAn no hay empleados</strong>\n        <p>Cuando las empresas registren su equipo, el resumen por cargo aparecer\u00E1 aqu\u00ED.</p>\n      </div>\n    }\n  </section>\n  </div>\n  <nav class=\"spatial-rail\" aria-label=\"Accesos secundarios\">\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/reports\" title=\"Reportes\" aria-label=\"Reportes\"><i class=\"pi pi-chart-bar\" aria-hidden=\"true\"></i></a>\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/security\" title=\"Seguridad\" aria-label=\"Seguridad\"><i class=\"pi pi-shield\" aria-hidden=\"true\"></i></a>\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/feedback-inbox\" title=\"Reportes de usuarios\" aria-label=\"Reportes de usuarios\"><i class=\"pi pi-inbox\" aria-hidden=\"true\"></i></a>\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/profile\" title=\"Mi perfil\" aria-label=\"Mi perfil\"><i class=\"pi pi-user\" aria-hidden=\"true\"></i></a>\n  </nav>\n  </div>\n  <nav class=\"spatial-dock\" aria-label=\"Vistas principales\">\n    <a class=\"spatial-dock__item spatial-dock__item--active\" routerLink=\"/superadmin/dashboard\"><i class=\"pi pi-chart-pie\" aria-hidden=\"true\"></i> Resumen</a>\n    <a class=\"spatial-dock__item\" routerLink=\"/superadmin/companies\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i> Empresas</a>\n    <a class=\"spatial-dock__item\" routerLink=\"/superadmin/employees\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i> Empleados</a>\n    <a class=\"spatial-dock__item\" routerLink=\"/superadmin/users\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i> Usuarios</a>\n  </nav>\n  </div>\n  }\n} @else {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n    <strong>No se pudo cargar el resumen</strong>\n    <p>Comprueba la conexi\u00F3n e int\u00E9ntalo de nuevo.</p>\n    <button class=\"button button-primary button-small\" type=\"button\" (click)=\"load()\">Intentar de nuevo</button>\n  </div>\n}\n", styles: [".spatial-dashboard-layout{display:flex;gap:var(--space-4);align-items:flex-start}.spatial-dashboard-main{min-width:0;flex:1}.spatial-rail{position:sticky;top:84px}.platform-overview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-bottom:20px}.platform-overview-card{display:flex;min-width:0;flex-direction:column;align-items:flex-start;gap:5px;padding:18px;border:1px solid var(--glass-border);border-radius:var(--radius-md);background:var(--glass-bg);color:var(--nk-text);text-decoration:none;transition:border-color .15s ease,transform .15s ease}.platform-overview-card:hover{transform:translateY(-2px);border-color:var(--nk-accent-text)}.platform-overview-card strong{font-size:26px;line-height:1}.platform-overview-card>span:last-child{color:var(--nk-body);font-size:12px}.platform-overview-icon{display:inline-flex;width:38px;height:38px;align-items:center;justify-content:center;margin-bottom:6px;border-radius:var(--radius-sm);background:var(--nk-accent-soft);color:var(--nk-accent-text);font-size:18px}.platform-overview-card--success .platform-overview-icon{background:var(--nk-accent-soft);color:var(--deploy-success)}.platform-overview-card--warning .platform-overview-icon{background:#f59e0b1f;color:var(--deploy-warning)}.platform-overview-card--muted .platform-overview-icon{background:var(--nk-panel);color:var(--nk-body)}.platform-role-panel{padding:20px}.platform-role-panel .section-heading{margin-bottom:14px}.platform-role-panel .section-heading h2{margin:0;font-size:18px}.platform-role-panel .section-heading p:not(.eyebrow){margin-top:5px}@media(max-width:900px){.spatial-dashboard-layout{display:block}.spatial-rail{display:none}}@media(max-width:640px){.platform-overview-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.platform-overview-card,.platform-role-panel{padding:14px}.platform-role-panel .section-heading{align-items:flex-start}}\n"], dependencies: [{ kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminDashboardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-dashboard", standalone: true, imports: [RouterLink], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA</p>\n    <h1>Resumen</h1>\n    <p class=\"heading-subtitle\">Empresas, equipos y actividad de soporte en toda la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando resumen\u2026</span>\n  </div>\n} @else if (data()) {\n  @if (data(); as overview) {\n  <div class=\"spatial-window\">\n  <div class=\"spatial-dashboard-layout\">\n  <div class=\"spatial-dashboard-main\">\n  <section class=\"platform-overview-grid spatial-grid\" aria-label=\"Indicadores de plataforma\">\n    <a routerLink=\"/superadmin/companies\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.companies }}</strong>\n      <span>Empresas</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.total }}</strong>\n      <span>Empleados no eliminados</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--success\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-check-circle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.active }}</strong>\n      <span>Empleados activos</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--warning\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-pause-circle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.inactive }}</strong>\n      <span>Empleados inactivos</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--muted\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-folder\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.archived }}</strong>\n      <span>Empleados archivados</span>\n    </a>\n    <a routerLink=\"/superadmin/employees\" class=\"platform-overview-card spatial-card platform-overview-card--muted\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-trash\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.employees.deleted }}</strong>\n      <span>Bajas l\u00F3gicas</span>\n    </a>\n    <a routerLink=\"/superadmin/users\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.users }}</strong>\n      <span>Cuentas de plataforma</span>\n    </a>\n    <a routerLink=\"/superadmin/feedback-inbox\" class=\"platform-overview-card spatial-card platform-overview-card--warning\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-inbox\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.feedback.open }}</strong>\n      <span>Reportes abiertos</span>\n    </a>\n    <a routerLink=\"/superadmin/feedback-inbox\" class=\"platform-overview-card spatial-card\">\n      <span class=\"platform-overview-icon spatial-card__icon\"><i class=\"pi pi-flag\" aria-hidden=\"true\"></i></span>\n      <strong>{{ overview.feedback.total }}</strong>\n      <span>Reportes recibidos</span>\n    </a>\n  </section>\n\n  <section class=\"panel platform-role-panel\">\n    <div class=\"section-heading\">\n      <div>\n        <p class=\"eyebrow\">EQUIPO DE LA PLATAFORMA</p>\n        <h2>Empleados por cargo</h2>\n        <p>Distribuci\u00F3n actual por rol, incluyendo empleados activos e inactivos.</p>\n      </div>\n      <a class=\"button button-secondary button-small\" routerLink=\"/superadmin/employees\">\n        Ver empleados\n        <i class=\"pi pi-arrow-right\" aria-hidden=\"true\"></i>\n      </a>\n    </div>\n\n    @if (overview.employees.byRole.length) {\n      <div class=\"table-scroll\">\n        <table class=\"inventory-table\">\n          <thead>\n            <tr>\n              <th scope=\"col\">CARGO</th>\n              <th scope=\"col\">TOTAL</th>\n              <th scope=\"col\">ACTIVOS</th>\n              <th scope=\"col\">INACTIVOS</th>\n              <th scope=\"col\">ARCHIVADOS</th>\n            </tr>\n          </thead>\n          <tbody>\n            @for (role of overview.employees.byRole; track role.role) {\n              <tr>\n                <td data-label=\"Cargo\"><strong>{{ roleLabel(role.role) }}</strong></td>\n                <td data-label=\"Total\">{{ role.total }}</td>\n                <td data-label=\"Activos\">{{ role.active }}</td>\n                <td data-label=\"Inactivos\">{{ role.inactive }}</td>\n                <td data-label=\"Archivados\">{{ role.archived }}</td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    } @else {\n      <div class=\"empty-state\">\n        <span class=\"empty-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n        <strong>A\u00FAn no hay empleados</strong>\n        <p>Cuando las empresas registren su equipo, el resumen por cargo aparecer\u00E1 aqu\u00ED.</p>\n      </div>\n    }\n  </section>\n  </div>\n  <nav class=\"spatial-rail\" aria-label=\"Accesos secundarios\">\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/reports\" title=\"Reportes\" aria-label=\"Reportes\"><i class=\"pi pi-chart-bar\" aria-hidden=\"true\"></i></a>\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/security\" title=\"Seguridad\" aria-label=\"Seguridad\"><i class=\"pi pi-shield\" aria-hidden=\"true\"></i></a>\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/feedback-inbox\" title=\"Reportes de usuarios\" aria-label=\"Reportes de usuarios\"><i class=\"pi pi-inbox\" aria-hidden=\"true\"></i></a>\n    <a class=\"spatial-rail__item\" routerLink=\"/superadmin/profile\" title=\"Mi perfil\" aria-label=\"Mi perfil\"><i class=\"pi pi-user\" aria-hidden=\"true\"></i></a>\n  </nav>\n  </div>\n  <nav class=\"spatial-dock\" aria-label=\"Vistas principales\">\n    <a class=\"spatial-dock__item spatial-dock__item--active\" routerLink=\"/superadmin/dashboard\"><i class=\"pi pi-chart-pie\" aria-hidden=\"true\"></i> Resumen</a>\n    <a class=\"spatial-dock__item\" routerLink=\"/superadmin/companies\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i> Empresas</a>\n    <a class=\"spatial-dock__item\" routerLink=\"/superadmin/employees\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i> Empleados</a>\n    <a class=\"spatial-dock__item\" routerLink=\"/superadmin/users\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i> Usuarios</a>\n  </nav>\n  </div>\n  }\n} @else {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n    <strong>No se pudo cargar el resumen</strong>\n    <p>Comprueba la conexi\u00F3n e int\u00E9ntalo de nuevo.</p>\n    <button class=\"button button-primary button-small\" type=\"button\" (click)=\"load()\">Intentar de nuevo</button>\n  </div>\n}\n", styles: [".spatial-dashboard-layout{display:flex;gap:var(--space-4);align-items:flex-start}.spatial-dashboard-main{min-width:0;flex:1}.spatial-rail{position:sticky;top:84px}.platform-overview-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:14px;margin-bottom:20px}.platform-overview-card{display:flex;min-width:0;flex-direction:column;align-items:flex-start;gap:5px;padding:18px;border:1px solid var(--glass-border);border-radius:var(--radius-md);background:var(--glass-bg);color:var(--nk-text);text-decoration:none;transition:border-color .15s ease,transform .15s ease}.platform-overview-card:hover{transform:translateY(-2px);border-color:var(--nk-accent-text)}.platform-overview-card strong{font-size:26px;line-height:1}.platform-overview-card>span:last-child{color:var(--nk-body);font-size:12px}.platform-overview-icon{display:inline-flex;width:38px;height:38px;align-items:center;justify-content:center;margin-bottom:6px;border-radius:var(--radius-sm);background:var(--nk-accent-soft);color:var(--nk-accent-text);font-size:18px}.platform-overview-card--success .platform-overview-icon{background:var(--nk-accent-soft);color:var(--deploy-success)}.platform-overview-card--warning .platform-overview-icon{background:#f59e0b1f;color:var(--deploy-warning)}.platform-overview-card--muted .platform-overview-icon{background:var(--nk-panel);color:var(--nk-body)}.platform-role-panel{padding:20px}.platform-role-panel .section-heading{margin-bottom:14px}.platform-role-panel .section-heading h2{margin:0;font-size:18px}.platform-role-panel .section-heading p:not(.eyebrow){margin-top:5px}@media(max-width:900px){.spatial-dashboard-layout{display:block}.spatial-rail{display:none}}@media(max-width:640px){.platform-overview-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px}.platform-overview-card,.platform-role-panel{padding:14px}.platform-role-panel .section-heading{align-items:flex-start}}\n"] }]
        }] });

var superadminDashboard_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminDashboardComponent: SuperadminDashboardComponent
});

const DEFAULT_PAGE_SIZE = 10;
class PaginationComponent {
    page = 1;
    pageSize = DEFAULT_PAGE_SIZE;
    totalItems = 0;
    itemLabel = "registros";
    pageChange = new EventEmitter();
    get totalPages() {
        return Math.max(1, Math.ceil(this.totalItems / this.pageSize));
    }
    get firstItem() {
        return this.totalItems === 0 ? 0 : (this.page - 1) * this.pageSize + 1;
    }
    get lastItem() {
        return Math.min(this.page * this.pageSize, this.totalItems);
    }
    get canGoPrevious() {
        return this.page > 1 && this.totalItems > 0;
    }
    get canGoNext() {
        return this.page < this.totalPages && this.lastItem < this.totalItems;
    }
    goTo(page) {
        if (page < 1 || page > this.totalPages || page === this.page)
            return;
        this.pageChange.emit(page);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PaginationComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: PaginationComponent, isStandalone: true, selector: "app-pagination", inputs: { page: "page", pageSize: "pageSize", totalItems: "totalItems", itemLabel: "itemLabel" }, outputs: { pageChange: "pageChange" }, ngImport: i0, template: "<nav class=\"pagination\" aria-label=\"Paginaci\u00F3n de resultados\">\n  <p class=\"pagination__summary\" aria-live=\"polite\">\n    @if (totalItems > 0) {\n      Mostrando <strong>{{ firstItem | number }}</strong>\u2013<strong>{{ lastItem | number }}</strong>\n      de <strong>{{ totalItems | number }}</strong> {{ itemLabel }}\n    } @else {\n      <strong>0</strong> {{ itemLabel }}\n    }\n  </p>\n\n  <div class=\"pagination__controls\">\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoPrevious\"\n      (click)=\"goTo(1)\"\n      aria-label=\"Ir a la primera p\u00E1gina\"\n      title=\"Primera p\u00E1gina\"\n    >\n      <i class=\"pi pi-angle-double-left\" aria-hidden=\"true\"></i>\n    </button>\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoPrevious\"\n      (click)=\"goTo(page - 1)\"\n      aria-label=\"Ir a la p\u00E1gina anterior\"\n      title=\"Anterior\"\n    >\n      <i class=\"pi pi-angle-left\" aria-hidden=\"true\"></i>\n      <span>Anterior</span>\n    </button>\n\n    <span class=\"pagination__page\" aria-current=\"page\">P\u00E1gina {{ page }} de {{ totalPages }}</span>\n\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoNext\"\n      (click)=\"goTo(page + 1)\"\n      aria-label=\"Ir a la p\u00E1gina siguiente\"\n      title=\"Siguiente\"\n    >\n      <span>Siguiente</span>\n      <i class=\"pi pi-angle-right\" aria-hidden=\"true\"></i>\n    </button>\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoNext\"\n      (click)=\"goTo(totalPages)\"\n      aria-label=\"Ir a la \u00FAltima p\u00E1gina\"\n      title=\"\u00DAltima p\u00E1gina\"\n    >\n      <i class=\"pi pi-angle-double-right\" aria-hidden=\"true\"></i>\n    </button>\n  </div>\n</nav>\n", styles: [":host{display:block}.pagination{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 18px;border-top:1px solid rgba(30,42,36,.28);color:#a6b3ab;font-size:12px}.pagination__summary{margin:0}.pagination__summary strong{color:#dce5df;font-weight:650}.pagination__controls{display:flex;align-items:center;gap:6px}.pagination__button{display:inline-flex;min-width:36px;height:36px;align-items:center;justify-content:center;gap:6px;padding:0 10px;border:1px solid rgba(95,169,140,.35);border-radius:10px;background:#0d1310;color:#dce5df;font:inherit;font-weight:600;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,color .16s ease}.pagination__button:hover:not(:disabled){background:#111a15;border-color:#5fa98c59}.pagination__button:focus-visible{outline:3px solid rgba(95,169,140,.45);outline-offset:2px}.pagination__button:disabled{color:#7d8a82;background:#0d1310;cursor:not-allowed}.pagination__page{min-width:92px;text-align:center;color:#dce5df;font-weight:600}@media(max-width:600px){.pagination{align-items:flex-start;flex-direction:column;gap:10px;padding:13px 15px}.pagination__controls{width:100%;justify-content:space-between}.pagination__button{min-width:38px;height:38px}.pagination__button span{display:none}.pagination__page{flex:1}}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "pipe", type: i1$2.DecimalPipe, name: "number" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PaginationComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-pagination", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<nav class=\"pagination\" aria-label=\"Paginaci\u00F3n de resultados\">\n  <p class=\"pagination__summary\" aria-live=\"polite\">\n    @if (totalItems > 0) {\n      Mostrando <strong>{{ firstItem | number }}</strong>\u2013<strong>{{ lastItem | number }}</strong>\n      de <strong>{{ totalItems | number }}</strong> {{ itemLabel }}\n    } @else {\n      <strong>0</strong> {{ itemLabel }}\n    }\n  </p>\n\n  <div class=\"pagination__controls\">\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoPrevious\"\n      (click)=\"goTo(1)\"\n      aria-label=\"Ir a la primera p\u00E1gina\"\n      title=\"Primera p\u00E1gina\"\n    >\n      <i class=\"pi pi-angle-double-left\" aria-hidden=\"true\"></i>\n    </button>\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoPrevious\"\n      (click)=\"goTo(page - 1)\"\n      aria-label=\"Ir a la p\u00E1gina anterior\"\n      title=\"Anterior\"\n    >\n      <i class=\"pi pi-angle-left\" aria-hidden=\"true\"></i>\n      <span>Anterior</span>\n    </button>\n\n    <span class=\"pagination__page\" aria-current=\"page\">P\u00E1gina {{ page }} de {{ totalPages }}</span>\n\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoNext\"\n      (click)=\"goTo(page + 1)\"\n      aria-label=\"Ir a la p\u00E1gina siguiente\"\n      title=\"Siguiente\"\n    >\n      <span>Siguiente</span>\n      <i class=\"pi pi-angle-right\" aria-hidden=\"true\"></i>\n    </button>\n    <button\n      type=\"button\"\n      class=\"pagination__button\"\n      [disabled]=\"!canGoNext\"\n      (click)=\"goTo(totalPages)\"\n      aria-label=\"Ir a la \u00FAltima p\u00E1gina\"\n      title=\"\u00DAltima p\u00E1gina\"\n    >\n      <i class=\"pi pi-angle-double-right\" aria-hidden=\"true\"></i>\n    </button>\n  </div>\n</nav>\n", styles: [":host{display:block}.pagination{display:flex;align-items:center;justify-content:space-between;gap:16px;padding:14px 18px;border-top:1px solid rgba(30,42,36,.28);color:#a6b3ab;font-size:12px}.pagination__summary{margin:0}.pagination__summary strong{color:#dce5df;font-weight:650}.pagination__controls{display:flex;align-items:center;gap:6px}.pagination__button{display:inline-flex;min-width:36px;height:36px;align-items:center;justify-content:center;gap:6px;padding:0 10px;border:1px solid rgba(95,169,140,.35);border-radius:10px;background:#0d1310;color:#dce5df;font:inherit;font-weight:600;cursor:pointer;transition:background-color .16s ease,border-color .16s ease,color .16s ease}.pagination__button:hover:not(:disabled){background:#111a15;border-color:#5fa98c59}.pagination__button:focus-visible{outline:3px solid rgba(95,169,140,.45);outline-offset:2px}.pagination__button:disabled{color:#7d8a82;background:#0d1310;cursor:not-allowed}.pagination__page{min-width:92px;text-align:center;color:#dce5df;font-weight:600}@media(max-width:600px){.pagination{align-items:flex-start;flex-direction:column;gap:10px;padding:13px 15px}.pagination__controls{width:100%;justify-content:space-between}.pagination__button{min-width:38px;height:38px}.pagination__button span{display:none}.pagination__page{flex:1}}\n"] }]
        }], propDecorators: { page: [{
                type: Input
            }], pageSize: [{
                type: Input
            }], totalItems: [{
                type: Input
            }], itemLabel: [{
                type: Input
            }], pageChange: [{
                type: Output
            }] } });

class SuperadminUsersComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    platform = inject(PlatformService);
    users = signal([], ...(ngDevMode ? [{ debugName: "users" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    kind = "";
    ngOnInit() {
        this.load();
    }
    reload() {
        this.page.set(1);
        this.load();
    }
    load() {
        this.loading.set(true);
        this.platform.listUsers({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
            kind: this.kind || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.users.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
    }
    goToPage(next) {
        if (next < 1 || next > this.pageCount())
            return;
        this.page.set(next);
        this.load();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminUsersComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminUsersComponent, isStandalone: true, selector: "app-superadmin-users", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA</p>\n    <h1>Usuarios del sistema</h1>\n    <p class=\"heading-subtitle\">Cuentas de empresas y administraci\u00F3n de la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i></span>\n      <strong>Usuarios</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input\n        [(ngModel)]=\"search\"\n        name=\"search\"\n        (keyup.enter)=\"reload()\"\n        placeholder=\"Buscar por nombre, correo o empresa\"\n        aria-label=\"Buscar usuarios\"\n        maxlength=\"100\"\n      />\n      <select [(ngModel)]=\"kind\" name=\"kind\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos</option>\n        <option value=\"owner\">Titulares de empresa</option>\n        <option value=\"super_admin\">Superadministradores</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reload()\">\n        <i class=\"pi pi-search\" aria-hidden=\"true\"></i>\n        Buscar\n      </button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando usuarios\u2026</span>\n    </div>\n  } @else if (users().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">NOMBRE</th>\n            <th scope=\"col\">CORREO</th>\n            <th scope=\"col\">ROLES</th>\n            <th scope=\"col\">EMPRESA</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (user of users(); track user.id) {\n            <tr>\n              <td data-label=\"Nombre\"><strong>{{ user.fullName }}</strong></td>\n              <td data-label=\"Correo\">{{ user.email }}</td>\n              <td data-label=\"Roles\">\n                <div class=\"role-chips\">\n                  @for (role of user.roles; track role) {\n                    <span class=\"role-chip\">{{ role }}</span>\n                  }\n                </div>\n              </td>\n              <td data-label=\"Empresa\">{{ user.companyName || \"\u2014\" }}</td>\n              <td data-label=\"Tipo\">\n                <span class=\"feedback-tag feedback-tag--other\">{{ user.accountLabel }}</span>\n              </td>\n              <td data-label=\"Estado\">\n                <span class=\"feedback-status\" [class.feedback-status--resolved]=\"user.recordStatus === 'active'\" [class.feedback-status--open]=\"user.recordStatus !== 'active'\">\n                  {{ user.recordStatus === \"active\" ? \"Activo\" : user.recordStatus }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <a class=\"icon-button\" [routerLink]=\"['/superadmin/users', user.id]\" title=\"Ver detalle\" aria-label=\"Ver detalle del usuario\">\n                  <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                </a>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i></span>\n      <strong>Sin usuarios</strong>\n      <p>No hay usuarios que coincidan con el filtro.</p>\n    </div>\n  }\n</section>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminUsersComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-users", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, RouterLink, PaginationComponent], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA</p>\n    <h1>Usuarios del sistema</h1>\n    <p class=\"heading-subtitle\">Cuentas de empresas y administraci\u00F3n de la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i></span>\n      <strong>Usuarios</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input\n        [(ngModel)]=\"search\"\n        name=\"search\"\n        (keyup.enter)=\"reload()\"\n        placeholder=\"Buscar por nombre, correo o empresa\"\n        aria-label=\"Buscar usuarios\"\n        maxlength=\"100\"\n      />\n      <select [(ngModel)]=\"kind\" name=\"kind\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos</option>\n        <option value=\"owner\">Titulares de empresa</option>\n        <option value=\"super_admin\">Superadministradores</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reload()\">\n        <i class=\"pi pi-search\" aria-hidden=\"true\"></i>\n        Buscar\n      </button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando usuarios\u2026</span>\n    </div>\n  } @else if (users().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">NOMBRE</th>\n            <th scope=\"col\">CORREO</th>\n            <th scope=\"col\">ROLES</th>\n            <th scope=\"col\">EMPRESA</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (user of users(); track user.id) {\n            <tr>\n              <td data-label=\"Nombre\"><strong>{{ user.fullName }}</strong></td>\n              <td data-label=\"Correo\">{{ user.email }}</td>\n              <td data-label=\"Roles\">\n                <div class=\"role-chips\">\n                  @for (role of user.roles; track role) {\n                    <span class=\"role-chip\">{{ role }}</span>\n                  }\n                </div>\n              </td>\n              <td data-label=\"Empresa\">{{ user.companyName || \"\u2014\" }}</td>\n              <td data-label=\"Tipo\">\n                <span class=\"feedback-tag feedback-tag--other\">{{ user.accountLabel }}</span>\n              </td>\n              <td data-label=\"Estado\">\n                <span class=\"feedback-status\" [class.feedback-status--resolved]=\"user.recordStatus === 'active'\" [class.feedback-status--open]=\"user.recordStatus !== 'active'\">\n                  {{ user.recordStatus === \"active\" ? \"Activo\" : user.recordStatus }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <a class=\"icon-button\" [routerLink]=\"['/superadmin/users', user.id]\" title=\"Ver detalle\" aria-label=\"Ver detalle del usuario\">\n                  <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                </a>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-users\" aria-hidden=\"true\"></i></span>\n      <strong>Sin usuarios</strong>\n      <p>No hay usuarios que coincidan con el filtro.</p>\n    </div>\n  }\n</section>\n" }]
        }] });

var superadminUsers_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminUsersComponent: SuperadminUsersComponent
});

class SuperadminUserDetailComponent {
    platform = inject(PlatformService);
    route = inject(ActivatedRoute);
    user = signal(null, ...(ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        const id = Number(this.route.snapshot.paramMap.get("id"));
        this.platform.getUser(id).subscribe({
            next: (response) => {
                this.user.set(response.data);
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminUserDetailComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminUserDetailComponent, isStandalone: true, selector: "app-superadmin-user-detail", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA \u00B7 USUARIO</p>\n    <h1>{{ user()?.fullName || \"Usuario\" }}</h1>\n    <p class=\"heading-subtitle\">Detalle de la cuenta del usuario.</p>\n  </div>\n  <a class=\"button button-secondary\" routerLink=\"/superadmin/users\">\n    <i class=\"pi pi-arrow-left\" aria-hidden=\"true\"></i>\n    Volver\n  </a>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando usuario\u2026</span>\n  </div>\n} @else if (user()) {\n  @if (user(); as user) {\n  <section class=\"panel detail-panel\">\n    <div class=\"detail-grid\">\n      <div><small>Nombre</small><strong>{{ user.fullName }}</strong></div>\n      <div><small>Correo</small><strong>{{ user.email }}</strong></div>\n      <div>\n        <small>Roles</small>\n        <div class=\"role-chips\">\n          @for (role of user.roles; track role) {\n            <span class=\"role-chip\">{{ role }}</span>\n          }\n        </div>\n      </div>\n      <div><small>Tipo de cuenta</small><strong>{{ user.accountLabel }}</strong></div>\n      <div><small>Empresa</small><strong>{{ user.companyName || \"\u2014\" }}</strong></div>\n      <div>\n        <small>Tipo de negocio</small>\n        <strong>{{ user.businessType === \"restaurant\" ? \"Restaurante\" : \"Tienda\" }}</strong>\n      </div>\n      <div><small>Estado</small><strong>{{ user.recordStatus }}</strong></div>\n      <div>\n        <small>\u00DAltimo acceso</small>\n        <strong>{{ user.security?.lastLoginAt ? (user.security?.lastLoginAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\") : \"Nunca\" }}</strong>\n      </div>\n      <div>\n        <small>Creado</small>\n        <strong>{{ user.createdAt | date: \"d MMM yyyy\" : \"\" : \"es-CO\" }}</strong>\n      </div>\n      @if (user.isEmployee && user.userId) {\n        <div>\n          <small>Empresa actual</small>\n          <a [routerLink]=\"['/superadmin/companies', user.userId]\">\n            {{ user.companyName || \"Ver empresa #\" + user.userId }}\n          </a>\n        </div>\n      }\n    </div>\n  </section>\n\n  @if (user.isOwner && user.employees?.length) {\n    <section class=\"panel\">\n      <div class=\"filter-bar\">\n        <div class=\"filter-title\">\n          <span class=\"panel-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <strong>Empleados</strong>\n          <span class=\"filter-count\">{{ user.employees?.length ?? 0 }}</span>\n        </div>\n      </div>\n      <div class=\"table-scroll\">\n        <table class=\"inventory-table\">\n          <thead>\n            <tr>\n              <th scope=\"col\">NOMBRE</th>\n              <th scope=\"col\">CORREO</th>\n              <th scope=\"col\">ROLES</th>\n              <th scope=\"col\">ESTADO</th>\n              <th scope=\"col\">ACCIONES</th>\n            </tr>\n          </thead>\n          <tbody>\n            @for (employee of user.employees; track employee.id) {\n              <tr>\n                <td data-label=\"Nombre\">{{ employee.fullName }}</td>\n                <td data-label=\"Correo\">{{ employee.email }}</td>\n                <td data-label=\"Roles\">\n                  <div class=\"role-chips\">\n                    @for (role of employee.roles; track role) {\n                      <span class=\"role-chip\">{{ role }}</span>\n                    }\n                  </div>\n                </td>\n                <td data-label=\"Estado\">{{ employee.recordStatus }}</td>\n                <td data-label=\"Acciones\">\n                  <a class=\"icon-button\" [routerLink]=\"['/superadmin/users', employee.id]\" aria-label=\"Ver detalle del usuario\">\n                    <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                  </a>\n                </td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    </section>\n  }\n  }\n} @else {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-user\" aria-hidden=\"true\"></i></span>\n    <strong>Usuario no encontrado</strong>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminUserDetailComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-user-detail", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, RouterLink], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA \u00B7 USUARIO</p>\n    <h1>{{ user()?.fullName || \"Usuario\" }}</h1>\n    <p class=\"heading-subtitle\">Detalle de la cuenta del usuario.</p>\n  </div>\n  <a class=\"button button-secondary\" routerLink=\"/superadmin/users\">\n    <i class=\"pi pi-arrow-left\" aria-hidden=\"true\"></i>\n    Volver\n  </a>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando usuario\u2026</span>\n  </div>\n} @else if (user()) {\n  @if (user(); as user) {\n  <section class=\"panel detail-panel\">\n    <div class=\"detail-grid\">\n      <div><small>Nombre</small><strong>{{ user.fullName }}</strong></div>\n      <div><small>Correo</small><strong>{{ user.email }}</strong></div>\n      <div>\n        <small>Roles</small>\n        <div class=\"role-chips\">\n          @for (role of user.roles; track role) {\n            <span class=\"role-chip\">{{ role }}</span>\n          }\n        </div>\n      </div>\n      <div><small>Tipo de cuenta</small><strong>{{ user.accountLabel }}</strong></div>\n      <div><small>Empresa</small><strong>{{ user.companyName || \"\u2014\" }}</strong></div>\n      <div>\n        <small>Tipo de negocio</small>\n        <strong>{{ user.businessType === \"restaurant\" ? \"Restaurante\" : \"Tienda\" }}</strong>\n      </div>\n      <div><small>Estado</small><strong>{{ user.recordStatus }}</strong></div>\n      <div>\n        <small>\u00DAltimo acceso</small>\n        <strong>{{ user.security?.lastLoginAt ? (user.security?.lastLoginAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\") : \"Nunca\" }}</strong>\n      </div>\n      <div>\n        <small>Creado</small>\n        <strong>{{ user.createdAt | date: \"d MMM yyyy\" : \"\" : \"es-CO\" }}</strong>\n      </div>\n      @if (user.isEmployee && user.userId) {\n        <div>\n          <small>Empresa actual</small>\n          <a [routerLink]=\"['/superadmin/companies', user.userId]\">\n            {{ user.companyName || \"Ver empresa #\" + user.userId }}\n          </a>\n        </div>\n      }\n    </div>\n  </section>\n\n  @if (user.isOwner && user.employees?.length) {\n    <section class=\"panel\">\n      <div class=\"filter-bar\">\n        <div class=\"filter-title\">\n          <span class=\"panel-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <strong>Empleados</strong>\n          <span class=\"filter-count\">{{ user.employees?.length ?? 0 }}</span>\n        </div>\n      </div>\n      <div class=\"table-scroll\">\n        <table class=\"inventory-table\">\n          <thead>\n            <tr>\n              <th scope=\"col\">NOMBRE</th>\n              <th scope=\"col\">CORREO</th>\n              <th scope=\"col\">ROLES</th>\n              <th scope=\"col\">ESTADO</th>\n              <th scope=\"col\">ACCIONES</th>\n            </tr>\n          </thead>\n          <tbody>\n            @for (employee of user.employees; track employee.id) {\n              <tr>\n                <td data-label=\"Nombre\">{{ employee.fullName }}</td>\n                <td data-label=\"Correo\">{{ employee.email }}</td>\n                <td data-label=\"Roles\">\n                  <div class=\"role-chips\">\n                    @for (role of employee.roles; track role) {\n                      <span class=\"role-chip\">{{ role }}</span>\n                    }\n                  </div>\n                </td>\n                <td data-label=\"Estado\">{{ employee.recordStatus }}</td>\n                <td data-label=\"Acciones\">\n                  <a class=\"icon-button\" [routerLink]=\"['/superadmin/users', employee.id]\" aria-label=\"Ver detalle del usuario\">\n                    <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                  </a>\n                </td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    </section>\n  }\n  }\n} @else {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-user\" aria-hidden=\"true\"></i></span>\n    <strong>Usuario no encontrado</strong>\n  </div>\n}\n" }]
        }] });

var superadminUserDetail_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminUserDetailComponent: SuperadminUserDetailComponent
});

class SuperadminEmployeesComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    platform = inject(PlatformService);
    employees = signal([], ...(ngDevMode ? [{ debugName: "employees" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    role = "";
    status = "";
    recordStatus = "";
    roleOptions = [
        { value: "admin", label: "Administrador" },
        { value: "cashier", label: "Cajero" },
        { value: "seller", label: "Vendedor" },
        { value: "courier", label: "Domiciliario" },
    ];
    ngOnInit() {
        this.load();
    }
    reload() {
        this.page.set(1);
        this.load();
    }
    load() {
        this.loading.set(true);
        this.platform.listEmployees({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
            role: this.role || undefined,
            status: this.status || undefined,
            recordStatus: this.recordStatus || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.employees.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: () => {
                this.employees.set([]);
                this.total.set(0);
                this.loading.set(false);
            },
        });
    }
    goToPage(next) {
        if (next < 1 || next > this.pageCount())
            return;
        this.page.set(next);
        this.load();
    }
    roleLabel(role) {
        return this.roleOptions.find((option) => option.value === role)?.label ?? role;
    }
    statusLabel(employee) {
        if (employee.recordStatus === "deleted")
            return "Eliminado";
        return employee.status === "active" ? "Activo" : "Inactivo";
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminEmployeesComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminEmployeesComponent, isStandalone: true, selector: "app-superadmin-employees", ngImport: i0, template: "<div class=\"page-heading\">\n      <div>\n        <p class=\"eyebrow\">PLATAFORMA</p>\n        <h1>Empleados</h1>\n        <p class=\"heading-subtitle\">Directorio global de empleados de todas las empresas, incluidos los inactivos.</p>\n      </div>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n        <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i> Actualizar\n      </button>\n    </div>\n\n    <section class=\"panel\">\n      <div class=\"filter-bar\">\n        <div class=\"filter-title\">\n          <span class=\"panel-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <strong>Empleados</strong>\n          <span class=\"filter-count\">{{ total() }}</span>\n        </div>\n        <div class=\"feedback-filters\">\n          <input\n            [(ngModel)]=\"search\"\n            name=\"search\"\n            (keyup.enter)=\"reload()\"\n            placeholder=\"Buscar por nombre, correo, documento o tel\u00E9fono\"\n            aria-label=\"Buscar empleados\"\n            maxlength=\"100\"\n          />\n          <select [(ngModel)]=\"role\" name=\"role\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por cargo\">\n            <option value=\"\">Todos los cargos</option>\n            @for (option of roleOptions; track option.value) {\n              <option [value]=\"option.value\">{{ option.label }}</option>\n            }\n          </select>\n          <select [(ngModel)]=\"status\" name=\"status\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por estado de empleado\">\n            <option value=\"\">Todos los estados</option>\n            <option value=\"active\">Activos</option>\n            <option value=\"inactive\">Inactivos</option>\n          </select>\n          <select [(ngModel)]=\"recordStatus\" name=\"recordStatus\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por estado de registro\">\n            <option value=\"\">Todos los registros</option>\n            <option value=\"active\">Vigentes</option>\n            <option value=\"inactive\">Inactivos (registro)</option>\n            <option value=\"archived\">Archivados</option>\n            <option value=\"deleted\">Eliminados</option>\n          </select>\n          <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reload()\">\n            <i class=\"pi pi-search\" aria-hidden=\"true\"></i> Buscar\n          </button>\n        </div>\n      </div>\n\n      @if (loading()) {\n        <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando empleados\u2026</span></div>\n      } @else if (employees().length) {\n        <div class=\"table-scroll\">\n          <table class=\"inventory-table\">\n            <thead>\n              <tr><th>NOMBRE</th><th>CORREO</th><th>EMPRESA</th><th>CARGO</th><th>ESTADO</th><th>REGISTRO</th><th>INGRESO</th></tr>\n            </thead>\n            <tbody>\n              @for (employee of employees(); track employee.id) {\n                <tr>\n                  <td data-label=\"Nombre\"><strong>{{ employee.fullName }}</strong></td>\n                  <td data-label=\"Correo\">{{ employee.email }}</td>\n                  <td data-label=\"Empresa\">{{ employee.companyName }}</td>\n                  <td data-label=\"Cargo\"><span class=\"feedback-tag feedback-tag--other\">{{ roleLabel(employee.role) }}</span></td>\n                  <td data-label=\"Estado\">\n                    <span class=\"feedback-status\" [class.feedback-status--resolved]=\"employee.status === 'active' && employee.recordStatus === 'active'\" [class.feedback-status--open]=\"employee.status !== 'active' || employee.recordStatus !== 'active'\">\n                      {{ statusLabel(employee) }}\n                    </span>\n                  </td>\n                  <td data-label=\"Registro\">{{ employee.recordStatus === \"deleted\" ? \"Eliminado\" : employee.recordStatus }}</td>\n                  <td data-label=\"Ingreso\">{{ employee.createdAt ? (employee.createdAt | date: \"d MMM y\" : \"\" : \"es-CO\") : \"\u2014\" }}</td>\n                </tr>\n              }\n            </tbody>\n          </table>\n        </div>\n        <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n      } @else {\n        <div class=\"empty-state\">\n          <span class=\"empty-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <strong>No hay empleados</strong>\n          <p>No encontramos empleados con los filtros seleccionados.</p>\n        </div>\n      }\n    </section>\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminEmployeesComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-employees", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, DatePipe, FormsModule, PaginationComponent], template: "<div class=\"page-heading\">\n      <div>\n        <p class=\"eyebrow\">PLATAFORMA</p>\n        <h1>Empleados</h1>\n        <p class=\"heading-subtitle\">Directorio global de empleados de todas las empresas, incluidos los inactivos.</p>\n      </div>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n        <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i> Actualizar\n      </button>\n    </div>\n\n    <section class=\"panel\">\n      <div class=\"filter-bar\">\n        <div class=\"filter-title\">\n          <span class=\"panel-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <strong>Empleados</strong>\n          <span class=\"filter-count\">{{ total() }}</span>\n        </div>\n        <div class=\"feedback-filters\">\n          <input\n            [(ngModel)]=\"search\"\n            name=\"search\"\n            (keyup.enter)=\"reload()\"\n            placeholder=\"Buscar por nombre, correo, documento o tel\u00E9fono\"\n            aria-label=\"Buscar empleados\"\n            maxlength=\"100\"\n          />\n          <select [(ngModel)]=\"role\" name=\"role\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por cargo\">\n            <option value=\"\">Todos los cargos</option>\n            @for (option of roleOptions; track option.value) {\n              <option [value]=\"option.value\">{{ option.label }}</option>\n            }\n          </select>\n          <select [(ngModel)]=\"status\" name=\"status\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por estado de empleado\">\n            <option value=\"\">Todos los estados</option>\n            <option value=\"active\">Activos</option>\n            <option value=\"inactive\">Inactivos</option>\n          </select>\n          <select [(ngModel)]=\"recordStatus\" name=\"recordStatus\" (ngModelChange)=\"reload()\" aria-label=\"Filtrar por estado de registro\">\n            <option value=\"\">Todos los registros</option>\n            <option value=\"active\">Vigentes</option>\n            <option value=\"inactive\">Inactivos (registro)</option>\n            <option value=\"archived\">Archivados</option>\n            <option value=\"deleted\">Eliminados</option>\n          </select>\n          <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reload()\">\n            <i class=\"pi pi-search\" aria-hidden=\"true\"></i> Buscar\n          </button>\n        </div>\n      </div>\n\n      @if (loading()) {\n        <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando empleados\u2026</span></div>\n      } @else if (employees().length) {\n        <div class=\"table-scroll\">\n          <table class=\"inventory-table\">\n            <thead>\n              <tr><th>NOMBRE</th><th>CORREO</th><th>EMPRESA</th><th>CARGO</th><th>ESTADO</th><th>REGISTRO</th><th>INGRESO</th></tr>\n            </thead>\n            <tbody>\n              @for (employee of employees(); track employee.id) {\n                <tr>\n                  <td data-label=\"Nombre\"><strong>{{ employee.fullName }}</strong></td>\n                  <td data-label=\"Correo\">{{ employee.email }}</td>\n                  <td data-label=\"Empresa\">{{ employee.companyName }}</td>\n                  <td data-label=\"Cargo\"><span class=\"feedback-tag feedback-tag--other\">{{ roleLabel(employee.role) }}</span></td>\n                  <td data-label=\"Estado\">\n                    <span class=\"feedback-status\" [class.feedback-status--resolved]=\"employee.status === 'active' && employee.recordStatus === 'active'\" [class.feedback-status--open]=\"employee.status !== 'active' || employee.recordStatus !== 'active'\">\n                      {{ statusLabel(employee) }}\n                    </span>\n                  </td>\n                  <td data-label=\"Registro\">{{ employee.recordStatus === \"deleted\" ? \"Eliminado\" : employee.recordStatus }}</td>\n                  <td data-label=\"Ingreso\">{{ employee.createdAt ? (employee.createdAt | date: \"d MMM y\" : \"\" : \"es-CO\") : \"\u2014\" }}</td>\n                </tr>\n              }\n            </tbody>\n          </table>\n        </div>\n        <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n      } @else {\n        <div class=\"empty-state\">\n          <span class=\"empty-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n          <strong>No hay empleados</strong>\n          <p>No encontramos empleados con los filtros seleccionados.</p>\n        </div>\n      }\n    </section>\n" }]
        }] });

var superadminEmployees_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminEmployeesComponent: SuperadminEmployeesComponent
});

class SuperadminCompaniesComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    platform = inject(PlatformService);
    companies = signal([], ...(ngDevMode ? [{ debugName: "companies" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    ngOnInit() {
        this.load();
    }
    reload() {
        this.page.set(1);
        this.load();
    }
    load() {
        this.loading.set(true);
        this.platform.listCompanies({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.companies.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
    }
    goToPage(next) {
        if (next < 1 || next > this.pageCount())
            return;
        this.page.set(next);
        this.load();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminCompaniesComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminCompaniesComponent, isStandalone: true, selector: "app-superadmin-companies", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA</p>\n    <h1>Empresas</h1>\n    <p class=\"heading-subtitle\">Cuentas registradas en la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n      <strong>Empresas</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input\n        [(ngModel)]=\"search\"\n        name=\"search\"\n        (keyup.enter)=\"reload()\"\n        placeholder=\"Buscar por nombre, due\u00F1o o correo\"\n        aria-label=\"Buscar empresas\"\n        maxlength=\"100\"\n      />\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reload()\">\n        <i class=\"pi pi-search\" aria-hidden=\"true\"></i>\n        Buscar\n      </button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando empresas\u2026</span>\n    </div>\n  } @else if (companies().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">EMPRESA</th>\n            <th scope=\"col\">DUE\u00D1O</th>\n            <th scope=\"col\">CORREO</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">MIEMBROS</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (company of companies(); track company.id) {\n            <tr>\n              <td data-label=\"Empresa\"><strong>{{ company.companyName }}</strong></td>\n              <td data-label=\"Due\u00F1o\">{{ company.ownerName }}</td>\n              <td data-label=\"Correo\">{{ company.ownerEmail }}</td>\n              <td data-label=\"Tipo\">\n                <span class=\"feedback-tag feedback-tag--other\">\n                  {{ company.businessType === \"restaurant\" ? \"Restaurante\" : \"Tienda\" }}\n                </span>\n              </td>\n              <td data-label=\"Miembros\">{{ company.memberCount }}</td>\n              <td data-label=\"Acciones\">\n                <a class=\"icon-button\" [routerLink]=\"['/superadmin/companies', company.id]\" title=\"Ver detalle\" aria-label=\"Ver detalle de empresa\">\n                  <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                </a>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n      <strong>Sin empresas</strong>\n      <p>No hay empresas que coincidan con el filtro.</p>\n    </div>\n  }\n</section>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminCompaniesComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-companies", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, RouterLink, PaginationComponent], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA</p>\n    <h1>Empresas</h1>\n    <p class=\"heading-subtitle\">Cuentas registradas en la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n      <strong>Empresas</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input\n        [(ngModel)]=\"search\"\n        name=\"search\"\n        (keyup.enter)=\"reload()\"\n        placeholder=\"Buscar por nombre, due\u00F1o o correo\"\n        aria-label=\"Buscar empresas\"\n        maxlength=\"100\"\n      />\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reload()\">\n        <i class=\"pi pi-search\" aria-hidden=\"true\"></i>\n        Buscar\n      </button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando empresas\u2026</span>\n    </div>\n  } @else if (companies().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">EMPRESA</th>\n            <th scope=\"col\">DUE\u00D1O</th>\n            <th scope=\"col\">CORREO</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">MIEMBROS</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (company of companies(); track company.id) {\n            <tr>\n              <td data-label=\"Empresa\"><strong>{{ company.companyName }}</strong></td>\n              <td data-label=\"Due\u00F1o\">{{ company.ownerName }}</td>\n              <td data-label=\"Correo\">{{ company.ownerEmail }}</td>\n              <td data-label=\"Tipo\">\n                <span class=\"feedback-tag feedback-tag--other\">\n                  {{ company.businessType === \"restaurant\" ? \"Restaurante\" : \"Tienda\" }}\n                </span>\n              </td>\n              <td data-label=\"Miembros\">{{ company.memberCount }}</td>\n              <td data-label=\"Acciones\">\n                <a class=\"icon-button\" [routerLink]=\"['/superadmin/companies', company.id]\" title=\"Ver detalle\" aria-label=\"Ver detalle de empresa\">\n                  <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                </a>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n      <strong>Sin empresas</strong>\n      <p>No hay empresas que coincidan con el filtro.</p>\n    </div>\n  }\n</section>\n" }]
        }] });

var superadminCompanies_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminCompaniesComponent: SuperadminCompaniesComponent
});

class SuperadminCompanyDetailComponent {
    platform = inject(PlatformService);
    route = inject(ActivatedRoute);
    company = signal(null, ...(ngDevMode ? [{ debugName: "company" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    get companyId() {
        return Number(this.route.snapshot.paramMap.get("id"));
    }
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.platform.getCompany(this.companyId).subscribe({
            next: (response) => {
                this.company.set(response.data);
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminCompanyDetailComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminCompanyDetailComponent, isStandalone: true, selector: "app-superadmin-company-detail", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA \u00B7 EMPRESA</p>\n    <h1>{{ company()?.companyName || \"Empresa\" }}</h1>\n    <p class=\"heading-subtitle\">Cuenta, due\u00F1o y equipo de la empresa.</p>\n  </div>\n  <div class=\"heading-actions\">\n    <a class=\"button button-secondary\" routerLink=\"/superadmin/companies\">\n      <i class=\"pi pi-arrow-left\" aria-hidden=\"true\"></i>\n      Volver\n    </a>\n  </div>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando empresa\u2026</span>\n  </div>\n} @else if (company()) {\n  @if (company(); as company) {\n  <section class=\"panel detail-panel\">\n    <div class=\"detail-grid\">\n      <div><small>Empresa</small><strong>{{ company.companyName }}</strong></div>\n      <div>\n        <small>Tipo de negocio</small>\n        <strong>{{ company.businessType === \"restaurant\" ? \"Restaurante\" : \"Tienda\" }}</strong>\n      </div>\n      <div>\n        <small>Due\u00F1o</small>\n        <a [routerLink]=\"['/superadmin/users', company.owner.id]\">{{ company.owner.fullName }}</a>\n      </div>\n      <div><small>Correo del due\u00F1o</small><strong>{{ company.owner.email }}</strong></div>\n      <div><small>Miembros</small><strong>{{ company.memberCount }}</strong></div>\n      <div>\n        <small>Estado</small>\n        <strong>{{ company.owner.recordStatus === \"active\" ? \"Activa\" : \"Inactiva\" }}</strong>\n      </div>\n      <div>\n        <small>Creada</small>\n        <strong>{{ company.owner.createdAt | date: \"d MMM yyyy\" : \"\" : \"es-CO\" }}</strong>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"panel\">\n    <div class=\"filter-bar\">\n      <div class=\"filter-title\">\n        <span class=\"panel-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n        <strong>Empleados</strong>\n        <span class=\"filter-count\">{{ company.employees.length }}</span>\n      </div>\n    </div>\n\n    @if (company.employees.length) {\n      <div class=\"table-scroll\">\n        <table class=\"inventory-table\">\n          <thead>\n            <tr>\n              <th scope=\"col\">NOMBRE</th>\n              <th scope=\"col\">CORREO</th>\n              <th scope=\"col\">CARGO</th>\n              <th scope=\"col\">ESTADO</th>\n            </tr>\n          </thead>\n          <tbody>\n            @for (employee of company.employees; track employee.id) {\n              <tr>\n                <td data-label=\"Nombre\">{{ employee.fullName }}</td>\n                <td data-label=\"Correo\">{{ employee.email }}</td>\n                <td data-label=\"Cargo\">\n                  <div class=\"role-chips\">\n                    @for (role of employee.roles; track role) {\n                      <span class=\"role-chip\">{{ role }}</span>\n                    }\n                  </div>\n                </td>\n                <td data-label=\"Estado\">\n                  {{ employee.recordStatus === \"deleted\" ? \"Eliminado\" : employee.status === \"active\" ? \"Activo\" : \"Inactivo\" }}\n                </td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    } @else {\n      <div class=\"empty-state\">\n        <span class=\"empty-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n        <strong>Sin empleados</strong>\n        <p>Esta empresa a\u00FAn no tiene empleados registrados.</p>\n      </div>\n    }\n  </section>\n  }\n} @else {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n    <strong>Empresa no encontrada</strong>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminCompanyDetailComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-company-detail", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, RouterLink], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">PLATAFORMA \u00B7 EMPRESA</p>\n    <h1>{{ company()?.companyName || \"Empresa\" }}</h1>\n    <p class=\"heading-subtitle\">Cuenta, due\u00F1o y equipo de la empresa.</p>\n  </div>\n  <div class=\"heading-actions\">\n    <a class=\"button button-secondary\" routerLink=\"/superadmin/companies\">\n      <i class=\"pi pi-arrow-left\" aria-hidden=\"true\"></i>\n      Volver\n    </a>\n  </div>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando empresa\u2026</span>\n  </div>\n} @else if (company()) {\n  @if (company(); as company) {\n  <section class=\"panel detail-panel\">\n    <div class=\"detail-grid\">\n      <div><small>Empresa</small><strong>{{ company.companyName }}</strong></div>\n      <div>\n        <small>Tipo de negocio</small>\n        <strong>{{ company.businessType === \"restaurant\" ? \"Restaurante\" : \"Tienda\" }}</strong>\n      </div>\n      <div>\n        <small>Due\u00F1o</small>\n        <a [routerLink]=\"['/superadmin/users', company.owner.id]\">{{ company.owner.fullName }}</a>\n      </div>\n      <div><small>Correo del due\u00F1o</small><strong>{{ company.owner.email }}</strong></div>\n      <div><small>Miembros</small><strong>{{ company.memberCount }}</strong></div>\n      <div>\n        <small>Estado</small>\n        <strong>{{ company.owner.recordStatus === \"active\" ? \"Activa\" : \"Inactiva\" }}</strong>\n      </div>\n      <div>\n        <small>Creada</small>\n        <strong>{{ company.owner.createdAt | date: \"d MMM yyyy\" : \"\" : \"es-CO\" }}</strong>\n      </div>\n    </div>\n  </section>\n\n  <section class=\"panel\">\n    <div class=\"filter-bar\">\n      <div class=\"filter-title\">\n        <span class=\"panel-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n        <strong>Empleados</strong>\n        <span class=\"filter-count\">{{ company.employees.length }}</span>\n      </div>\n    </div>\n\n    @if (company.employees.length) {\n      <div class=\"table-scroll\">\n        <table class=\"inventory-table\">\n          <thead>\n            <tr>\n              <th scope=\"col\">NOMBRE</th>\n              <th scope=\"col\">CORREO</th>\n              <th scope=\"col\">CARGO</th>\n              <th scope=\"col\">ESTADO</th>\n            </tr>\n          </thead>\n          <tbody>\n            @for (employee of company.employees; track employee.id) {\n              <tr>\n                <td data-label=\"Nombre\">{{ employee.fullName }}</td>\n                <td data-label=\"Correo\">{{ employee.email }}</td>\n                <td data-label=\"Cargo\">\n                  <div class=\"role-chips\">\n                    @for (role of employee.roles; track role) {\n                      <span class=\"role-chip\">{{ role }}</span>\n                    }\n                  </div>\n                </td>\n                <td data-label=\"Estado\">\n                  {{ employee.recordStatus === \"deleted\" ? \"Eliminado\" : employee.status === \"active\" ? \"Activo\" : \"Inactivo\" }}\n                </td>\n              </tr>\n            }\n          </tbody>\n        </table>\n      </div>\n    } @else {\n      <div class=\"empty-state\">\n        <span class=\"empty-icon\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i></span>\n        <strong>Sin empleados</strong>\n        <p>Esta empresa a\u00FAn no tiene empleados registrados.</p>\n      </div>\n    }\n  </section>\n  }\n} @else {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-building\" aria-hidden=\"true\"></i></span>\n    <strong>Empresa no encontrada</strong>\n  </div>\n}\n" }]
        }] });

var superadminCompanyDetail_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminCompanyDetailComponent: SuperadminCompanyDetailComponent
});

const COP_FORMATTER = new Intl.NumberFormat("es-CO", {
    style: "currency",
    currency: "COP",
    maximumFractionDigits: 0,
});
function formatCurrency(value) {
    return COP_FORMATTER.format(Number.isFinite(value) ? Number(value) : 0);
}

const STATUS_LABELS$2 = {
    pending: "Pendiente",
    paid: "Pagado",
    failed: "Fallido",
    cancelled: "Cancelado",
};
const METHOD_LABELS = {
    nequi: "Nequi",
    transfer: "Transferencia",
    cash: "Efectivo",
    card: "Tarjeta",
    other: "Otro",
};
/** Facturación global de la plataforma: pagos registrados por el sistema externo. */
class SuperadminPaymentsComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    billing = inject(BillingService);
    statusLabels = STATUS_LABELS$2;
    statuses = ["pending", "paid", "failed", "cancelled"];
    payments = signal([], ...(ngDevMode ? [{ debugName: "payments" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal("", ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    selected = signal(null, ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    statusFilter = "";
    planFilter = "";
    search = "";
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.errorMessage.set("");
        this.billing.listAll({
            page: this.page(),
            limit: this.pageSize,
            status: this.statusFilter || undefined,
            planCode: this.planFilter || undefined,
            search: this.search.trim() || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.payments.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? response.data?.length ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.errorMessage.set(error?.error?.message || "No se pudieron cargar los pagos.");
            },
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    open(payment) {
        this.selected.set(payment);
    }
    close() {
        this.selected.set(null);
    }
    statusLabel(status) {
        return STATUS_LABELS$2[status] ?? status;
    }
    methodLabel(method) {
        return method ? METHOD_LABELS[method] ?? method : "—";
    }
    planLabel(payment) {
        return payment.planName || payment.planCode || "—";
    }
    formatMoney(value, currency = "COP") {
        if (currency === "COP")
            return formatCurrency(value);
        return new Intl.NumberFormat("es-CO", { style: "currency", currency }).format(Number(value) || 0);
    }
    formatDate(value) {
        if (!value)
            return "—";
        return new Date(value).toLocaleString("es-CO", {
            day: "2-digit",
            month: "short",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminPaymentsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminPaymentsComponent, isStandalone: true, selector: "app-superadmin-payments", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">SUPER ADMIN \u00B7 FACTURACI\u00D3N</p>\n    <h1>Pagos</h1>\n    <p class=\"heading-subtitle\">Facturas y pagos registrados para las empresas de esta plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-credit-card\" aria-hidden=\"true\"></i></span>\n      <strong>Pagos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input\n        [(ngModel)]=\"search\"\n        name=\"search\"\n        (keyup.enter)=\"applyFilters()\"\n        placeholder=\"Buscar por empresa, due\u00F1o, correo o referencia\"\n        aria-label=\"Buscar pagos\"\n        maxlength=\"100\"\n      />\n      <select [(ngModel)]=\"statusFilter\" name=\"statusFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        @for (status of statuses; track status) {\n          <option [value]=\"status\">{{ statusLabels[status] }}</option>\n        }\n      </select>\n      <select [(ngModel)]=\"planFilter\" name=\"planFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por plan\">\n        <option value=\"\">Todos los planes</option>\n        <option value=\"basic\">B\u00E1sico</option>\n        <option value=\"advanced\">Avanzado</option>\n        <option value=\"free\">Gratuito</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\">\n        <i class=\"pi pi-search\" aria-hidden=\"true\"></i>\n        Buscar\n      </button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando pagos\u2026</span>\n    </div>\n  } @else if (errorMessage()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n      <strong>No se pudo abrir la facturaci\u00F3n</strong>\n      <p>{{ errorMessage() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n        <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n        Reintentar\n      </button>\n    </div>\n  } @else if (payments().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">PAGO</th>\n            <th scope=\"col\">FECHA</th>\n            <th scope=\"col\">EMPRESA</th>\n            <th scope=\"col\">DUE\u00D1O</th>\n            <th scope=\"col\">PLAN</th>\n            <th scope=\"col\">PERIODO</th>\n            <th scope=\"col\">MONTO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">REFERENCIA</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (payment of payments(); track payment.id || payment._id) {\n            <tr>\n              <td data-label=\"Pago\"><strong>#{{ payment.id || payment._id }}</strong></td>\n              <td data-label=\"Fecha\">{{ formatDate(payment.paidAt || payment.createdAt) }}</td>\n              <td data-label=\"Empresa\">{{ payment.userSnapshot?.companyName || \"\u2014\" }}</td>\n              <td data-label=\"Due\u00F1o\">\n                <span>{{ payment.userSnapshot?.fullName || \"\u2014\" }}</span>\n                @if (payment.userSnapshot?.email) {\n                  <small class=\"table-subtext\">{{ payment.userSnapshot?.email }}</small>\n                }\n              </td>\n              <td data-label=\"Plan\">{{ planLabel(payment) }}</td>\n              <td data-label=\"Periodo\">{{ payment.period || \"\u2014\" }}</td>\n              <td data-label=\"Monto\"><strong>{{ formatMoney(payment.amount, payment.currency) }}</strong></td>\n              <td data-label=\"Estado\">\n                <span class=\"payment-status payment-status--{{ payment.status }}\">{{ statusLabel(payment.status) }}</span>\n              </td>\n              <td data-label=\"Referencia\">{{ payment.reference || \"\u2014\" }}</td>\n              <td data-label=\"Acciones\">\n                <button class=\"icon-button\" type=\"button\" title=\"Ver detalle\" aria-label=\"Ver detalle\" (click)=\"open(payment)\">\n                  <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                </button>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination\n      [page]=\"page()\"\n      [pageSize]=\"pageSize\"\n      [totalItems]=\"total()\"\n      (pageChange)=\"goToPage($event)\"\n    />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-credit-card\" aria-hidden=\"true\"></i></span>\n      <strong>Sin pagos registrados</strong>\n      <p>Cuando el sistema de pagos registre movimientos, aparecer\u00E1n en esta bandeja.</p>\n    </div>\n  }\n</section>\n\n@if (selected(); as payment) {\n  <div class=\"dialog-backdrop\" (click)=\"close()\">\n    <section class=\"form-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"payment-detail-title\" (click)=\"$event.stopPropagation()\">\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">PAGO #{{ payment.id || payment._id }}</p>\n          <h2 id=\"payment-detail-title\">{{ planLabel(payment) }}</h2>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close()\"><i class=\"pi pi-times\"></i></button>\n      </div>\n      <div class=\"feedback-detail\">\n        <div class=\"feedback-detail-meta\">\n          <span><i class=\"pi pi-building\"></i> {{ payment.userSnapshot?.companyName || \"\u2014\" }}</span>\n          <span><i class=\"pi pi-user\"></i> {{ payment.userSnapshot?.fullName || \"\u2014\" }}</span>\n          <span><i class=\"pi pi-envelope\"></i> {{ payment.userSnapshot?.email || \"\u2014\" }}</span>\n          <span><i class=\"pi pi-calendar\"></i> {{ formatDate(payment.paidAt || payment.createdAt) }}</span>\n        </div>\n        <div class=\"detail-grid\">\n          <div><small>Monto</small><strong>{{ formatMoney(payment.amount, payment.currency) }}</strong></div>\n          <div><small>Estado</small><strong>{{ statusLabel(payment.status) }}</strong></div>\n          <div><small>M\u00E9todo</small><strong>{{ methodLabel(payment.method) }}</strong></div>\n          <div><small>Periodo</small><strong>{{ payment.period || \"\u2014\" }}</strong></div>\n          <div><small>Referencia</small><strong>{{ payment.reference || \"\u2014\" }}</strong></div>\n          <div><small>ID empresa</small><strong>{{ payment.userId }}</strong></div>\n        </div>\n        @if (payment.notes) {\n          <p class=\"feedback-detail-body\">{{ payment.notes }}</p>\n        }\n      </div>\n      <div class=\"dialog-actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close()\">Cerrar</button>\n      </div>\n    </section>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminPaymentsComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-payments", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, PaginationComponent], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">SUPER ADMIN \u00B7 FACTURACI\u00D3N</p>\n    <h1>Pagos</h1>\n    <p class=\"heading-subtitle\">Facturas y pagos registrados para las empresas de esta plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-credit-card\" aria-hidden=\"true\"></i></span>\n      <strong>Pagos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input\n        [(ngModel)]=\"search\"\n        name=\"search\"\n        (keyup.enter)=\"applyFilters()\"\n        placeholder=\"Buscar por empresa, due\u00F1o, correo o referencia\"\n        aria-label=\"Buscar pagos\"\n        maxlength=\"100\"\n      />\n      <select [(ngModel)]=\"statusFilter\" name=\"statusFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        @for (status of statuses; track status) {\n          <option [value]=\"status\">{{ statusLabels[status] }}</option>\n        }\n      </select>\n      <select [(ngModel)]=\"planFilter\" name=\"planFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por plan\">\n        <option value=\"\">Todos los planes</option>\n        <option value=\"basic\">B\u00E1sico</option>\n        <option value=\"advanced\">Avanzado</option>\n        <option value=\"free\">Gratuito</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\">\n        <i class=\"pi pi-search\" aria-hidden=\"true\"></i>\n        Buscar\n      </button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando pagos\u2026</span>\n    </div>\n  } @else if (errorMessage()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n      <strong>No se pudo abrir la facturaci\u00F3n</strong>\n      <p>{{ errorMessage() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n        <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n        Reintentar\n      </button>\n    </div>\n  } @else if (payments().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">PAGO</th>\n            <th scope=\"col\">FECHA</th>\n            <th scope=\"col\">EMPRESA</th>\n            <th scope=\"col\">DUE\u00D1O</th>\n            <th scope=\"col\">PLAN</th>\n            <th scope=\"col\">PERIODO</th>\n            <th scope=\"col\">MONTO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">REFERENCIA</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (payment of payments(); track payment.id || payment._id) {\n            <tr>\n              <td data-label=\"Pago\"><strong>#{{ payment.id || payment._id }}</strong></td>\n              <td data-label=\"Fecha\">{{ formatDate(payment.paidAt || payment.createdAt) }}</td>\n              <td data-label=\"Empresa\">{{ payment.userSnapshot?.companyName || \"\u2014\" }}</td>\n              <td data-label=\"Due\u00F1o\">\n                <span>{{ payment.userSnapshot?.fullName || \"\u2014\" }}</span>\n                @if (payment.userSnapshot?.email) {\n                  <small class=\"table-subtext\">{{ payment.userSnapshot?.email }}</small>\n                }\n              </td>\n              <td data-label=\"Plan\">{{ planLabel(payment) }}</td>\n              <td data-label=\"Periodo\">{{ payment.period || \"\u2014\" }}</td>\n              <td data-label=\"Monto\"><strong>{{ formatMoney(payment.amount, payment.currency) }}</strong></td>\n              <td data-label=\"Estado\">\n                <span class=\"payment-status payment-status--{{ payment.status }}\">{{ statusLabel(payment.status) }}</span>\n              </td>\n              <td data-label=\"Referencia\">{{ payment.reference || \"\u2014\" }}</td>\n              <td data-label=\"Acciones\">\n                <button class=\"icon-button\" type=\"button\" title=\"Ver detalle\" aria-label=\"Ver detalle\" (click)=\"open(payment)\">\n                  <i class=\"pi pi-eye\" aria-hidden=\"true\"></i>\n                </button>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination\n      [page]=\"page()\"\n      [pageSize]=\"pageSize\"\n      [totalItems]=\"total()\"\n      (pageChange)=\"goToPage($event)\"\n    />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-credit-card\" aria-hidden=\"true\"></i></span>\n      <strong>Sin pagos registrados</strong>\n      <p>Cuando el sistema de pagos registre movimientos, aparecer\u00E1n en esta bandeja.</p>\n    </div>\n  }\n</section>\n\n@if (selected(); as payment) {\n  <div class=\"dialog-backdrop\" (click)=\"close()\">\n    <section class=\"form-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"payment-detail-title\" (click)=\"$event.stopPropagation()\">\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">PAGO #{{ payment.id || payment._id }}</p>\n          <h2 id=\"payment-detail-title\">{{ planLabel(payment) }}</h2>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close()\"><i class=\"pi pi-times\"></i></button>\n      </div>\n      <div class=\"feedback-detail\">\n        <div class=\"feedback-detail-meta\">\n          <span><i class=\"pi pi-building\"></i> {{ payment.userSnapshot?.companyName || \"\u2014\" }}</span>\n          <span><i class=\"pi pi-user\"></i> {{ payment.userSnapshot?.fullName || \"\u2014\" }}</span>\n          <span><i class=\"pi pi-envelope\"></i> {{ payment.userSnapshot?.email || \"\u2014\" }}</span>\n          <span><i class=\"pi pi-calendar\"></i> {{ formatDate(payment.paidAt || payment.createdAt) }}</span>\n        </div>\n        <div class=\"detail-grid\">\n          <div><small>Monto</small><strong>{{ formatMoney(payment.amount, payment.currency) }}</strong></div>\n          <div><small>Estado</small><strong>{{ statusLabel(payment.status) }}</strong></div>\n          <div><small>M\u00E9todo</small><strong>{{ methodLabel(payment.method) }}</strong></div>\n          <div><small>Periodo</small><strong>{{ payment.period || \"\u2014\" }}</strong></div>\n          <div><small>Referencia</small><strong>{{ payment.reference || \"\u2014\" }}</strong></div>\n          <div><small>ID empresa</small><strong>{{ payment.userId }}</strong></div>\n        </div>\n        @if (payment.notes) {\n          <p class=\"feedback-detail-body\">{{ payment.notes }}</p>\n        }\n      </div>\n      <div class=\"dialog-actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close()\">Cerrar</button>\n      </div>\n    </section>\n  </div>\n}\n" }]
        }] });

var superadminPayments_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminPaymentsComponent: SuperadminPaymentsComponent
});

const TYPE_LABELS = {
    bug: "Error",
    suggestion: "Sugerencia",
    other: "Otro",
};
const STATUS_LABELS$1 = {
    open: "Abierto",
    reviewed: "Revisado",
    resolved: "Resuelto",
};
/** Bandeja global de reportes de usuarios. Solo el super admin accede aquí. */
class FeedbackInboxComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    api = inject(ApiService);
    notifications = inject(NotificationService);
    typeLabels = TYPE_LABELS;
    statusLabels = STATUS_LABELS$1;
    statuses = ["open", "reviewed", "resolved"];
    items = signal([], ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    errorMessage = signal("", ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    statusFilter = "";
    typeFilter = "";
    search = "";
    selected = signal(null, ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.errorMessage.set("");
        this.api.get("/foundation/feedback", {
            page: this.page(),
            status: this.statusFilter || undefined,
            type: this.typeFilter || undefined,
            search: this.search.trim() || undefined,
            limit: this.pageSize,
        }).subscribe({
            next: (response) => {
                const pagination = response.metadata?.pagination;
                const totalPages = Math.max(1, pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.items.set(response.data ?? []);
                this.total.set(pagination?.total ?? response.data.length);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.errorMessage.set(error?.error?.message || "No se pudieron cargar los reportes.");
            },
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    open(item) {
        this.selected.set(item);
    }
    close() {
        this.selected.set(null);
    }
    changeStatus(item, status) {
        if (item.status === status)
            return;
        this.api.put(`/foundation/feedback/${item.id || item._id}/status`, { status }).subscribe({
            next: () => {
                this.notifications.success("Estado actualizado", `Ahora: ${STATUS_LABELS$1[status]}.`);
                this.items.update((list) => list.map((candidate) => (candidate.id === item.id ? { ...candidate, status } : candidate)));
                this.selected.update((current) => (current && current.id === item.id ? { ...current, status } : current));
            },
            error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta actualizar el estado nuevamente."),
        });
    }
    typeIcon(type) {
        return type === "bug" ? "pi pi-exclamation-triangle" : type === "suggestion" ? "pi pi-lightbulb" : "pi pi-comment";
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: FeedbackInboxComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: FeedbackInboxComponent, isStandalone: true, selector: "app-feedback-inbox", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">SUPER ADMIN</p>\n    <h1>Reportes de usuarios</h1>\n    <p class=\"heading-subtitle\">Bugs, hallazgos y sugerencias enviados desde todas las empresas.</p>\n  </div>\n  <button class=\"button button-secondary\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Actualizar</button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\"><span class=\"panel-icon\"><i class=\"pi pi-inbox\"></i></span><strong>Bandeja</strong><span class=\"filter-count\">{{ total() }}</span></div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar por t\u00EDtulo o descripci\u00F3n\" aria-label=\"Buscar reportes\" />\n      <select [(ngModel)]=\"statusFilter\" name=\"statusFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        @for (status of statuses; track status) { <option [value]=\"status\">{{ statusLabels[status] }}</option> }\n      </select>\n      <select [(ngModel)]=\"typeFilter\" name=\"typeFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"bug\">Error</option>\n        <option value=\"suggestion\">Sugerencia</option>\n        <option value=\"other\">Otro</option>\n      </select>\n      <button class=\"button button-secondary button-small\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando reportes\u2026</span></div>\n  } @else if (errorMessage()) {\n    <div class=\"empty-state\" role=\"alert\"><span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span><strong>No se pudo abrir la bandeja</strong><p>{{ errorMessage() }}</p><button class=\"button button-secondary\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button></div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\"><table class=\"inventory-table\">\n      <thead><tr><th>TIPO</th><th>T\u00CDTULO</th><th>REPORTADO POR</th><th>FECHA</th><th>ESTADO</th><th>ACCIONES</th></tr></thead>\n      <tbody>@for (item of items(); track item.id || item._id) {\n        <tr>\n          <td data-label=\"Tipo\"><span class=\"feedback-tag feedback-tag--{{ item.type }}\"><i [class]=\"typeIcon(item.type)\"></i> {{ typeLabels[item.type] }}</span></td>\n          <td data-label=\"T\u00EDtulo\"><strong>{{ item.title }}</strong></td>\n          <td data-label=\"Reportado por\"><span>{{ item.userSnapshot?.fullName || item.userSnapshot?.email || \"\u2014\" }}</span>@if (item.userSnapshot?.companyName) { <small class=\"table-subtext\">{{ item.userSnapshot?.companyName }}</small> }</td>\n          <td data-label=\"Fecha\">{{ item.createdAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\" }}</td>\n          <td data-label=\"Estado\"><span class=\"feedback-status feedback-status--{{ item.status }}\">{{ statusLabels[item.status] }}</span></td>\n          <td data-label=\"Acciones\"><button class=\"icon-button\" title=\"Ver detalle\" aria-label=\"Ver detalle\" (click)=\"open(item)\"><i class=\"pi pi-eye\"></i></button></td>\n        </tr>\n      }</tbody>\n    </table></div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\"><span class=\"empty-icon\"><i class=\"pi pi-inbox\"></i></span><strong>Sin reportes</strong><p>Cuando los usuarios env\u00EDen bugs o sugerencias, aparecer\u00E1n aqu\u00ED.</p></div>\n  }\n</section>\n\n@if (selected(); as item) {\n  <div class=\"dialog-backdrop\" (click)=\"close()\">\n    <section class=\"form-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"feedback-detail-title\" (click)=\"$event.stopPropagation()\">\n      <div class=\"dialog-heading\">\n        <div><p class=\"eyebrow\">{{ typeLabels[item.type] }} \u00B7 #{{ item.id || item._id }}</p><h2 id=\"feedback-detail-title\">{{ item.title }}</h2></div>\n        <button class=\"icon-button\" aria-label=\"Cerrar\" (click)=\"close()\"><i class=\"pi pi-times\"></i></button>\n      </div>\n      <div class=\"feedback-detail\">\n        <div class=\"feedback-detail-meta\">\n          <span><i class=\"pi pi-user\"></i> {{ item.userSnapshot?.fullName || item.userSnapshot?.email || \"\u2014\" }}</span>\n          @if (item.userSnapshot?.companyName) { <span><i class=\"pi pi-building\"></i> {{ item.userSnapshot?.companyName }}</span> }\n          <span><i class=\"pi pi-calendar\"></i> {{ item.createdAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\" }}</span>\n        </div>\n        <p class=\"feedback-detail-body\">{{ item.description }}</p>\n        <div class=\"feedback-detail-status\">\n          <span>Estado:</span>\n          @for (status of statuses; track status) {\n            <button class=\"button button-small\" [class.button-primary]=\"item.status === status\" [class.button-secondary]=\"item.status !== status\" (click)=\"changeStatus(item, status)\">{{ statusLabels[status] }}</button>\n          }\n        </div>\n      </div>\n      <div class=\"dialog-actions\"><button class=\"button button-secondary\" (click)=\"close()\">Cerrar</button></div>\n    </section>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: FeedbackInboxComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-feedback-inbox", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule, FormsModule, PaginationComponent], template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">SUPER ADMIN</p>\n    <h1>Reportes de usuarios</h1>\n    <p class=\"heading-subtitle\">Bugs, hallazgos y sugerencias enviados desde todas las empresas.</p>\n  </div>\n  <button class=\"button button-secondary\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Actualizar</button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\"><span class=\"panel-icon\"><i class=\"pi pi-inbox\"></i></span><strong>Bandeja</strong><span class=\"filter-count\">{{ total() }}</span></div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar por t\u00EDtulo o descripci\u00F3n\" aria-label=\"Buscar reportes\" />\n      <select [(ngModel)]=\"statusFilter\" name=\"statusFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        @for (status of statuses; track status) { <option [value]=\"status\">{{ statusLabels[status] }}</option> }\n      </select>\n      <select [(ngModel)]=\"typeFilter\" name=\"typeFilter\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"bug\">Error</option>\n        <option value=\"suggestion\">Sugerencia</option>\n        <option value=\"other\">Otro</option>\n      </select>\n      <button class=\"button button-secondary button-small\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando reportes\u2026</span></div>\n  } @else if (errorMessage()) {\n    <div class=\"empty-state\" role=\"alert\"><span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span><strong>No se pudo abrir la bandeja</strong><p>{{ errorMessage() }}</p><button class=\"button button-secondary\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button></div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\"><table class=\"inventory-table\">\n      <thead><tr><th>TIPO</th><th>T\u00CDTULO</th><th>REPORTADO POR</th><th>FECHA</th><th>ESTADO</th><th>ACCIONES</th></tr></thead>\n      <tbody>@for (item of items(); track item.id || item._id) {\n        <tr>\n          <td data-label=\"Tipo\"><span class=\"feedback-tag feedback-tag--{{ item.type }}\"><i [class]=\"typeIcon(item.type)\"></i> {{ typeLabels[item.type] }}</span></td>\n          <td data-label=\"T\u00EDtulo\"><strong>{{ item.title }}</strong></td>\n          <td data-label=\"Reportado por\"><span>{{ item.userSnapshot?.fullName || item.userSnapshot?.email || \"\u2014\" }}</span>@if (item.userSnapshot?.companyName) { <small class=\"table-subtext\">{{ item.userSnapshot?.companyName }}</small> }</td>\n          <td data-label=\"Fecha\">{{ item.createdAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\" }}</td>\n          <td data-label=\"Estado\"><span class=\"feedback-status feedback-status--{{ item.status }}\">{{ statusLabels[item.status] }}</span></td>\n          <td data-label=\"Acciones\"><button class=\"icon-button\" title=\"Ver detalle\" aria-label=\"Ver detalle\" (click)=\"open(item)\"><i class=\"pi pi-eye\"></i></button></td>\n        </tr>\n      }</tbody>\n    </table></div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\"><span class=\"empty-icon\"><i class=\"pi pi-inbox\"></i></span><strong>Sin reportes</strong><p>Cuando los usuarios env\u00EDen bugs o sugerencias, aparecer\u00E1n aqu\u00ED.</p></div>\n  }\n</section>\n\n@if (selected(); as item) {\n  <div class=\"dialog-backdrop\" (click)=\"close()\">\n    <section class=\"form-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"feedback-detail-title\" (click)=\"$event.stopPropagation()\">\n      <div class=\"dialog-heading\">\n        <div><p class=\"eyebrow\">{{ typeLabels[item.type] }} \u00B7 #{{ item.id || item._id }}</p><h2 id=\"feedback-detail-title\">{{ item.title }}</h2></div>\n        <button class=\"icon-button\" aria-label=\"Cerrar\" (click)=\"close()\"><i class=\"pi pi-times\"></i></button>\n      </div>\n      <div class=\"feedback-detail\">\n        <div class=\"feedback-detail-meta\">\n          <span><i class=\"pi pi-user\"></i> {{ item.userSnapshot?.fullName || item.userSnapshot?.email || \"\u2014\" }}</span>\n          @if (item.userSnapshot?.companyName) { <span><i class=\"pi pi-building\"></i> {{ item.userSnapshot?.companyName }}</span> }\n          <span><i class=\"pi pi-calendar\"></i> {{ item.createdAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\" }}</span>\n        </div>\n        <p class=\"feedback-detail-body\">{{ item.description }}</p>\n        <div class=\"feedback-detail-status\">\n          <span>Estado:</span>\n          @for (status of statuses; track status) {\n            <button class=\"button button-small\" [class.button-primary]=\"item.status === status\" [class.button-secondary]=\"item.status !== status\" (click)=\"changeStatus(item, status)\">{{ statusLabels[status] }}</button>\n          }\n        </div>\n      </div>\n      <div class=\"dialog-actions\"><button class=\"button button-secondary\" (click)=\"close()\">Cerrar</button></div>\n    </section>\n  </div>\n}\n" }]
        }] });

var feedbackInbox_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    FeedbackInboxComponent: FeedbackInboxComponent
});

/** Cliente del panel de seguridad de registro (solo super admin). */
class PlatformSecurityService {
    api = inject(ApiService);
    http = inject(HttpClient);
    endpoint = inject(BackendEndpointService);
    summary() {
        return this.api.get("/foundation/sys/security/summary");
    }
    // ── Países ─────────────────────────────────────────────────
    listCountries(params) {
        return this.api.list("/foundation/sys/security/countries", params);
    }
    countryCatalog() {
        return this.api.get("/foundation/sys/security/countries/catalog");
    }
    createCountries(body) {
        return this.api.post("/foundation/sys/security/countries", body);
    }
    updateCountry(id, body) {
        return this.api.patch(`/foundation/sys/security/countries/${id}`, body);
    }
    bulkCountries(ids, operation) {
        return this.api.post("/foundation/sys/security/countries/bulk", { ids, operation });
    }
    deleteCountry(id) {
        return this.api.delete(`/foundation/sys/security/countries/${id}`);
    }
    // ── Excepciones ────────────────────────────────────────────
    listExceptions(params) {
        return this.api.list("/foundation/sys/security/exceptions", params);
    }
    createException(body) {
        return this.api.post("/foundation/sys/security/exceptions", body);
    }
    updateException(id, body) {
        return this.api.patch(`/foundation/sys/security/exceptions/${id}`, body);
    }
    deleteException(id) {
        return this.api.delete(`/foundation/sys/security/exceptions/${id}`);
    }
    // ── Intentos de acceso (registro y login) ──────────────────
    listRegistrations(params) {
        return this.api.list("/foundation/sys/security/registrations", params);
    }
    registrationStats(params) {
        return this.api.get("/foundation/sys/security/registrations/stats", params);
    }
    getRegistration(id) {
        return this.api.get(`/foundation/sys/security/registrations/${id}`);
    }
    reviewRegistration(id, body) {
        return this.api.patch(`/foundation/sys/security/registrations/${id}`, body);
    }
    /** Bloquea el intento y vincula la decisión al bloqueo creado. */
    blockRegistration(id, body) {
        return this.api.post(`/foundation/sys/security/registrations/${id}/block`, body);
    }
    /** Desactiva los bloqueos originados por el intento y restaura su decisión. */
    unblockRegistration(id) {
        return this.api.post(`/foundation/sys/security/registrations/${id}/unblock`, {});
    }
    bulkBlockRegistrations(body) {
        return this.api.post("/foundation/sys/security/registrations/bulk-block", body);
    }
    /** Limpieza manual: elimina los intentos seleccionados, todos o por antigüedad. */
    purgeRegistrations(body) {
        return this.api.post("/foundation/sys/security/registrations/purge", body);
    }
    /** Descarga el CSV con los filtros activos. */
    exportRegistrations(params) {
        let query = "";
        if (params) {
            const search = new URLSearchParams();
            for (const [key, value] of Object.entries(params)) {
                if (value !== undefined && value !== null && value !== "")
                    search.set(key, String(value));
            }
            query = search.toString() ? `?${search.toString()}` : "";
        }
        return this.http.get(`${this.endpoint.apiUrl}/foundation/sys/security/registrations/export${query}`, {
            responseType: "blob",
        });
    }
    // ── Correos y dominios ─────────────────────────────────────
    listBlockedEmails(params) {
        return this.api.list("/foundation/sys/security/blocked-emails", params);
    }
    createBlockedEmail(body) {
        return this.api.post("/foundation/sys/security/blocked-emails", body);
    }
    updateBlockedEmail(id, body) {
        return this.api.patch(`/foundation/sys/security/blocked-emails/${id}`, body);
    }
    deleteBlockedEmail(id) {
        return this.api.delete(`/foundation/sys/security/blocked-emails/${id}`);
    }
    // ── IPs y rangos ───────────────────────────────────────────
    listBlockedIps(params) {
        return this.api.list("/foundation/sys/security/blocked-ips", params);
    }
    createBlockedIp(body) {
        return this.api.post("/foundation/sys/security/blocked-ips", body);
    }
    updateBlockedIp(id, body) {
        return this.api.patch(`/foundation/sys/security/blocked-ips/${id}`, body);
    }
    deleteBlockedIp(id) {
        return this.api.delete(`/foundation/sys/security/blocked-ips/${id}`);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlatformSecurityService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlatformSecurityService, providedIn: "root" });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlatformSecurityService, decorators: [{
            type: Injectable,
            args: [{ providedIn: "root" }]
        }] });

const AUDIT_EVENT_LABELS = {
    registration: "Registro",
    login: "Inicio de sesión",
};
const DECISION_LABELS = {
    allowed: "Permitido",
    rejected: "Rechazado",
    blocked: "Bloqueado",
};
const REVIEW_LABELS = {
    pending: "Sin revisar",
    reviewed: "Revisado",
    dismissed: "Descartado",
};
const SIGNAL_LABELS = {
    captcha_failed: "Captcha fallido",
    blocked: "Indicador bloqueado",
    empty_user_agent: "Sin navegador",
    disposable_email: "Correo temporal",
};
const REASON_LABELS = {
    OK: "Acceso permitido",
    IP_BLOCKED: "IP bloqueada",
    EMAIL_BLOCKED: "Correo bloqueado",
    DOMAIN_BLOCKED: "Dominio bloqueado",
    COUNTRY_NOT_ALLOWED: "País no permitido",
    COUNTRY_UNKNOWN: "País desconocido",
    CAPTCHA_REQUIRED: "Captcha requerido",
    CAPTCHA_FAILED: "Captcha inválido",
    REGISTRATION_FAILED: "Fallo al registrar",
    LOGIN_FAILED: "Inicio de sesión fallido",
};
const BLOCK_REASONS = [
    { value: "manual", label: "Manual" },
    { value: "abuse", label: "Abuso" },
    { value: "bot", label: "Bot" },
    { value: "fraud", label: "Fraude" },
    { value: "disposable", label: "Correo temporal" },
    { value: "import", label: "Importación" },
];
function eventLabel(eventType) {
    return AUDIT_EVENT_LABELS[eventType] ?? "Registro";
}
function reasonLabel(code, eventType) {
    if (eventType === "login") {
        if (code === "OK")
            return "Inicio de sesión permitido";
        if (code === "REGISTRATION_FAILED")
            return "Inicio de sesión fallido";
    }
    if (eventType === "registration" && code === "OK")
        return "Registro permitido";
    return REASON_LABELS[code] ?? code;
}
function signalLabel(code) {
    return SIGNAL_LABELS[code] ?? code;
}

class SecuritySummaryComponent {
    service = inject(PlatformSecurityService);
    decisionLabels = DECISION_LABELS;
    summary = signal(null, ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.error.set("");
        this.service.summary().subscribe({
            next: (response) => {
                this.summary.set(response.data);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.error.set(error?.error?.message || "No se pudo cargar el resumen.");
            },
        });
    }
    reasonLabel = reasonLabel;
    eventLabel = eventLabel;
    share(count) {
        const rejected = this.summary()?.today.rejected ?? 0;
        return rejected > 0 ? Math.round((count / rejected) * 100) : 0;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecuritySummaryComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecuritySummaryComponent, isStandalone: true, selector: "app-security-summary", ngImport: i0, template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">HOY</p>\n    <h2>Actividad de acceso</h2>\n    <p>Registros, inicios de sesi\u00F3n y bloqueos activos en toda la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando resumen\u2026</span>\n  </div>\n} @else if (error()) {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n    <strong>No se pudo abrir el resumen</strong>\n    <p>{{ error() }}</p>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n      <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i> Reintentar\n    </button>\n  </div>\n} @else {\n  @if (summary(); as data) {\n  <section class=\"security-summary-grid\" aria-label=\"Indicadores de seguridad\">\n    <article class=\"security-stat spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-sign-in\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.total }}</strong>\n      <span>Intentos hoy</span>\n    </article>\n    <article class=\"security-stat security-stat--success spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-check-circle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.allowed }}</strong>\n      <span>Accesos permitidos</span>\n    </article>\n    <article class=\"security-stat security-stat--danger spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-ban\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.rejected }}</strong>\n      <span>Rechazados o bloqueados</span>\n    </article>\n    <article class=\"security-stat security-stat--warning spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-envelope\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.blockedEmails.active }}</strong>\n      <span>Correos/dominios bloqueados</span>\n    </article>\n    <article class=\"security-stat security-stat--warning spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-globe\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.blockedIps.active }}</strong>\n      <span>IPs/CIDR bloqueadas</span>\n    </article>\n    <article class=\"security-stat security-stat--warning spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-exclamation-triangle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.suspicious }}</strong>\n      <span>Con se\u00F1ales de bot hoy</span>\n    </article>\n    <article class=\"security-stat spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-eye\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.pendingReview }}</strong>\n      <span>Rechazos sin revisar</span>\n    </article>\n    <article class=\"security-stat spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-flag\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.countries.total }}</strong>\n      <span>Reglas de pa\u00EDs</span>\n    </article>\n  </section>\n\n  <div class=\"security-two-columns\">\n    <section class=\"panel\">\n      <div class=\"security-section-heading security-section-heading--compact\">\n        <div>\n          <p class=\"eyebrow\">MOTIVOS</p>\n          <h2>Rechazos y bloqueos de hoy</h2>\n        </div>\n      </div>\n      @if (data.topReasons.length) {\n        <div class=\"security-reason-list\">\n          @for (reason of data.topReasons; track reason.code) {\n            <div class=\"security-reason\">\n              <div class=\"security-reason-head\">\n                <span>{{ reasonLabel(reason.code) }}</span>\n                <strong>{{ reason.count }}</strong>\n              </div>\n              <div class=\"security-reason-track\">\n                <span [style.width.%]=\"share(reason.count)\"></span>\n              </div>\n            </div>\n          }\n        </div>\n      } @else {\n        <div class=\"empty-state empty-state--compact\">\n          <span class=\"empty-icon\"><i class=\"pi pi-check\" aria-hidden=\"true\"></i></span>\n          <strong>Sin rechazos ni bloqueos hoy</strong>\n          <p>No hay intentos rechazados o bloqueados en la jornada.</p>\n        </div>\n      }\n    </section>\n\n    <section class=\"panel\">\n      <div class=\"security-section-heading security-section-heading--compact\">\n        <div>\n          <p class=\"eyebrow\">\u00DALTIMOS</p>\n          <h2>Intentos recientes</h2>\n        </div>\n      </div>\n      @if (data.recent.length) {\n        <ul class=\"security-recent\">\n          @for (item of data.recent; track item.id) {\n            <li>\n              <span class=\"security-decision\"\n                [class.security-decision--allowed]=\"item.decision === 'allowed'\"\n                [class.security-decision--blocked]=\"item.decision === 'blocked'\">\n                <i class=\"pi\" [class.pi-check]=\"item.decision === 'allowed'\" [class.pi-lock]=\"item.decision === 'blocked'\" [class.pi-ban]=\"item.decision === 'rejected'\" aria-hidden=\"true\"></i>\n                {{ decisionLabels[item.decision] }}\n              </span>\n              <div class=\"security-recent-copy\">\n                <strong>{{ item.email || \"Sin correo\" }}</strong>\n                <small>{{ eventLabel(item.eventType) }} \u00B7 {{ reasonLabel(item.reasonCode, item.eventType) }} \u00B7 {{ item.ip || \"IP desconocida\" }} \u00B7 {{ item.country || \"\u2014\" }}</small>\n              </div>\n              <time>{{ item.createdAt | date: \"HH:mm\" : \"\" : \"es-CO\" }}</time>\n            </li>\n          }\n        </ul>\n      } @else {\n        <div class=\"empty-state empty-state--compact\">\n          <span class=\"empty-icon\"><i class=\"pi pi-inbox\" aria-hidden=\"true\"></i></span>\n          <strong>Sin actividad</strong>\n          <p>Los intentos aparecer\u00E1n aqu\u00ED apenas ocurran.</p>\n        </div>\n      }\n    </section>\n  </div>\n  }\n}\n", styles: [".security-summary-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:16px}.security-stat{display:flex;flex-direction:column;gap:5px;padding:16px;border:1px solid var(--glass-border);border-radius:14px;background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur));backdrop-filter:blur(var(--glass-blur));transition:transform .15s ease,border-color .15s ease}.security-stat:hover{transform:translateY(-2px);border-color:var(--nk-accent-text)}.security-stat-icon{display:grid;width:30px;height:30px;margin-bottom:4px;place-items:center;border-radius:9px;color:var(--nk-accent-text);background:var(--nk-accent-soft);font-size:12px}.security-stat--success .security-stat-icon{color:var(--nk-accent-text)}.security-stat--danger .security-stat-icon{color:var(--deploy-error);background:#f08a7e1f}.security-stat--warning .security-stat-icon{color:var(--deploy-warning);background:#e7b45a1f}.security-stat strong{color:var(--nk-text);font-size:26px;font-weight:650;letter-spacing:-1px;line-height:1}.security-stat>span:last-child{color:var(--nk-body);font-size:9px;line-height:1.4}.security-two-columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}.security-reason-list{display:flex;flex-direction:column;gap:13px;padding:17px 18px 20px}.security-reason-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;color:var(--nk-text);font-size:10px}.security-reason-head strong{color:var(--nk-text);font-size:11px}.security-reason-track{height:5px;overflow:hidden;border-radius:99px;background:var(--nk-panel-2)}.security-reason-track span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--nk-accent),var(--nk-accent-text))}.security-recent{margin:0;padding:8px 18px 14px;list-style:none}.security-recent li{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(30,42,36,.27)}.security-recent li:last-child{border-bottom:0}.security-recent-copy{display:flex;min-width:0;flex:1;flex-direction:column;gap:3px}.security-recent-copy strong{overflow:hidden;color:var(--nk-text);font-size:10px;text-overflow:ellipsis;white-space:nowrap}.security-recent-copy small{overflow:hidden;color:var(--nk-muted);font-size:8px;text-overflow:ellipsis;white-space:nowrap}.security-recent time{color:var(--nk-muted);font-size:8px}.security-decision{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:99px;color:var(--deploy-error);background:#f08a7e1f;font-size:8px;font-weight:700;white-space:nowrap}.security-decision--allowed{color:var(--nk-accent-text);background:#5fa98c21}.security-decision--blocked{color:var(--deploy-warning);background:#e7b45a24}@media(max-width:640px){.security-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.security-stat strong{font-size:22px}}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecuritySummaryComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-summary", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [CommonModule], template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">HOY</p>\n    <h2>Actividad de acceso</h2>\n    <p>Registros, inicios de sesi\u00F3n y bloqueos activos en toda la plataforma.</p>\n  </div>\n  <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n    <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n    Actualizar\n  </button>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel\" role=\"status\">\n    <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n    <span>Cargando resumen\u2026</span>\n  </div>\n} @else if (error()) {\n  <div class=\"empty-state\" role=\"alert\">\n    <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n    <strong>No se pudo abrir el resumen</strong>\n    <p>{{ error() }}</p>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n      <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i> Reintentar\n    </button>\n  </div>\n} @else {\n  @if (summary(); as data) {\n  <section class=\"security-summary-grid\" aria-label=\"Indicadores de seguridad\">\n    <article class=\"security-stat spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-sign-in\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.total }}</strong>\n      <span>Intentos hoy</span>\n    </article>\n    <article class=\"security-stat security-stat--success spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-check-circle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.allowed }}</strong>\n      <span>Accesos permitidos</span>\n    </article>\n    <article class=\"security-stat security-stat--danger spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-ban\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.rejected }}</strong>\n      <span>Rechazados o bloqueados</span>\n    </article>\n    <article class=\"security-stat security-stat--warning spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-envelope\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.blockedEmails.active }}</strong>\n      <span>Correos/dominios bloqueados</span>\n    </article>\n    <article class=\"security-stat security-stat--warning spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-globe\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.blockedIps.active }}</strong>\n      <span>IPs/CIDR bloqueadas</span>\n    </article>\n    <article class=\"security-stat security-stat--warning spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-exclamation-triangle\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.today.suspicious }}</strong>\n      <span>Con se\u00F1ales de bot hoy</span>\n    </article>\n    <article class=\"security-stat spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-eye\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.pendingReview }}</strong>\n      <span>Rechazos sin revisar</span>\n    </article>\n    <article class=\"security-stat spatial-card\">\n      <span class=\"security-stat-icon\"><i class=\"pi pi-flag\" aria-hidden=\"true\"></i></span>\n      <strong>{{ data.countries.total }}</strong>\n      <span>Reglas de pa\u00EDs</span>\n    </article>\n  </section>\n\n  <div class=\"security-two-columns\">\n    <section class=\"panel\">\n      <div class=\"security-section-heading security-section-heading--compact\">\n        <div>\n          <p class=\"eyebrow\">MOTIVOS</p>\n          <h2>Rechazos y bloqueos de hoy</h2>\n        </div>\n      </div>\n      @if (data.topReasons.length) {\n        <div class=\"security-reason-list\">\n          @for (reason of data.topReasons; track reason.code) {\n            <div class=\"security-reason\">\n              <div class=\"security-reason-head\">\n                <span>{{ reasonLabel(reason.code) }}</span>\n                <strong>{{ reason.count }}</strong>\n              </div>\n              <div class=\"security-reason-track\">\n                <span [style.width.%]=\"share(reason.count)\"></span>\n              </div>\n            </div>\n          }\n        </div>\n      } @else {\n        <div class=\"empty-state empty-state--compact\">\n          <span class=\"empty-icon\"><i class=\"pi pi-check\" aria-hidden=\"true\"></i></span>\n          <strong>Sin rechazos ni bloqueos hoy</strong>\n          <p>No hay intentos rechazados o bloqueados en la jornada.</p>\n        </div>\n      }\n    </section>\n\n    <section class=\"panel\">\n      <div class=\"security-section-heading security-section-heading--compact\">\n        <div>\n          <p class=\"eyebrow\">\u00DALTIMOS</p>\n          <h2>Intentos recientes</h2>\n        </div>\n      </div>\n      @if (data.recent.length) {\n        <ul class=\"security-recent\">\n          @for (item of data.recent; track item.id) {\n            <li>\n              <span class=\"security-decision\"\n                [class.security-decision--allowed]=\"item.decision === 'allowed'\"\n                [class.security-decision--blocked]=\"item.decision === 'blocked'\">\n                <i class=\"pi\" [class.pi-check]=\"item.decision === 'allowed'\" [class.pi-lock]=\"item.decision === 'blocked'\" [class.pi-ban]=\"item.decision === 'rejected'\" aria-hidden=\"true\"></i>\n                {{ decisionLabels[item.decision] }}\n              </span>\n              <div class=\"security-recent-copy\">\n                <strong>{{ item.email || \"Sin correo\" }}</strong>\n                <small>{{ eventLabel(item.eventType) }} \u00B7 {{ reasonLabel(item.reasonCode, item.eventType) }} \u00B7 {{ item.ip || \"IP desconocida\" }} \u00B7 {{ item.country || \"\u2014\" }}</small>\n              </div>\n              <time>{{ item.createdAt | date: \"HH:mm\" : \"\" : \"es-CO\" }}</time>\n            </li>\n          }\n        </ul>\n      } @else {\n        <div class=\"empty-state empty-state--compact\">\n          <span class=\"empty-icon\"><i class=\"pi pi-inbox\" aria-hidden=\"true\"></i></span>\n          <strong>Sin actividad</strong>\n          <p>Los intentos aparecer\u00E1n aqu\u00ED apenas ocurran.</p>\n        </div>\n      }\n    </section>\n  </div>\n  }\n}\n", styles: [".security-summary-grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(170px,1fr));gap:12px;margin-bottom:16px}.security-stat{display:flex;flex-direction:column;gap:5px;padding:16px;border:1px solid var(--glass-border);border-radius:14px;background:var(--glass-bg);-webkit-backdrop-filter:blur(var(--glass-blur));backdrop-filter:blur(var(--glass-blur));transition:transform .15s ease,border-color .15s ease}.security-stat:hover{transform:translateY(-2px);border-color:var(--nk-accent-text)}.security-stat-icon{display:grid;width:30px;height:30px;margin-bottom:4px;place-items:center;border-radius:9px;color:var(--nk-accent-text);background:var(--nk-accent-soft);font-size:12px}.security-stat--success .security-stat-icon{color:var(--nk-accent-text)}.security-stat--danger .security-stat-icon{color:var(--deploy-error);background:#f08a7e1f}.security-stat--warning .security-stat-icon{color:var(--deploy-warning);background:#e7b45a1f}.security-stat strong{color:var(--nk-text);font-size:26px;font-weight:650;letter-spacing:-1px;line-height:1}.security-stat>span:last-child{color:var(--nk-body);font-size:9px;line-height:1.4}.security-two-columns{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px}.security-reason-list{display:flex;flex-direction:column;gap:13px;padding:17px 18px 20px}.security-reason-head{display:flex;align-items:center;justify-content:space-between;margin-bottom:6px;color:var(--nk-text);font-size:10px}.security-reason-head strong{color:var(--nk-text);font-size:11px}.security-reason-track{height:5px;overflow:hidden;border-radius:99px;background:var(--nk-panel-2)}.security-reason-track span{display:block;height:100%;border-radius:inherit;background:linear-gradient(90deg,var(--nk-accent),var(--nk-accent-text))}.security-recent{margin:0;padding:8px 18px 14px;list-style:none}.security-recent li{display:flex;align-items:center;gap:10px;padding:10px 0;border-bottom:1px solid rgba(30,42,36,.27)}.security-recent li:last-child{border-bottom:0}.security-recent-copy{display:flex;min-width:0;flex:1;flex-direction:column;gap:3px}.security-recent-copy strong{overflow:hidden;color:var(--nk-text);font-size:10px;text-overflow:ellipsis;white-space:nowrap}.security-recent-copy small{overflow:hidden;color:var(--nk-muted);font-size:8px;text-overflow:ellipsis;white-space:nowrap}.security-recent time{color:var(--nk-muted);font-size:8px}.security-decision{display:inline-flex;align-items:center;gap:5px;padding:4px 8px;border-radius:99px;color:var(--deploy-error);background:#f08a7e1f;font-size:8px;font-weight:700;white-space:nowrap}.security-decision--allowed{color:var(--nk-accent-text);background:#5fa98c21}.security-decision--blocked{color:var(--deploy-warning);background:#e7b45a24}@media(max-width:640px){.security-summary-grid{grid-template-columns:repeat(2,minmax(0,1fr))}.security-stat strong{font-size:22px}}\n"] }]
        }] });

/** Resumen de intentos filtrados de la auditoría. */
class SecurityAuditStatsComponent {
    summary = input.required(...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    reasonLabel = reasonLabel;
    signalLabel = signalLabel;
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditStatsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityAuditStatsComponent, isStandalone: true, selector: "app-security-audit-stats", inputs: { summary: { classPropertyName: "summary", publicName: "summary", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: "<section class=\"security-stats\">\n  <article class=\"security-stat\">\n    <span>Intentos filtrados</span>\n    <strong>{{ summary().total }}</strong>\n  </article>\n  @for (reason of summary().byReason.slice(0, 3); track reason.value) {\n    <article class=\"security-stat\">\n      <span>{{ reasonLabel(reason.value || \"\") }}</span>\n      <strong>{{ reason.count }}</strong>\n    </article>\n  }\n  @for (signal of summary().bySignal.slice(0, 2); track signal.value) {\n    <article class=\"security-stat security-stat--warning\">\n      <span>{{ signalLabel(signal.value || \"\") }}</span>\n      <strong>{{ signal.count }}</strong>\n    </article>\n  }\n</section>\n", changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditStatsComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-audit-stats", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"security-stats\">\n  <article class=\"security-stat\">\n    <span>Intentos filtrados</span>\n    <strong>{{ summary().total }}</strong>\n  </article>\n  @for (reason of summary().byReason.slice(0, 3); track reason.value) {\n    <article class=\"security-stat\">\n      <span>{{ reasonLabel(reason.value || \"\") }}</span>\n      <strong>{{ reason.count }}</strong>\n    </article>\n  }\n  @for (signal of summary().bySignal.slice(0, 2); track signal.value) {\n    <article class=\"security-stat security-stat--warning\">\n      <span>{{ signalLabel(signal.value || \"\") }}</span>\n      <strong>{{ signal.count }}</strong>\n    </article>\n  }\n</section>\n" }]
        }], propDecorators: { summary: [{ type: i0.Input, args: [{ isSignal: true, alias: "summary", required: true }] }] } });

/** Detalle de un intento de acceso auditado. */
class SecurityAuditDetailDialogComponent {
    item = input.required(...(ngDevMode ? [{ debugName: "item" }] : /* istanbul ignore next */ []));
    close = output();
    block = output();
    unblock = output();
    decisionLabels = DECISION_LABELS;
    reviewLabels = REVIEW_LABELS;
    eventLabel = eventLabel;
    reasonLabel = reasonLabel;
    signalLabel = signalLabel;
    previousDecisionLabel(item) {
        return item.previousDecision ? this.decisionLabels[item.previousDecision] : "—";
    }
    captchaLabel(item) {
        if (item.captchaSuccess)
            return "Verificado";
        if (item.captchaRequired)
            return item.captchaError || "Falló";
        return "No exigido";
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditDetailDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityAuditDetailDialogComponent, isStandalone: true, selector: "app-security-audit-detail-dialog", inputs: { item: { classPropertyName: "item", publicName: "item", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { close: "close", block: "block", unblock: "unblock" }, ngImport: i0, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-detail-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">INTENTO DE ACCESO #{{ item().id }}</p>\n        <h2 id=\"audit-detail-title\">{{ decisionLabels[item().decision] }}</h2>\n        <p>{{ item().email || \"Sin correo\" }}</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      <dl class=\"security-detail-list\">\n        <div><dt>Fecha</dt><dd>{{ item().createdAt | date: \"d MMM yyyy, HH:mm:ss\" : \"\" : \"es-CO\" }}</dd></div>\n        <div><dt>Evento</dt><dd>{{ eventLabel(item().eventType) }}</dd></div>\n        <div><dt>Motivo</dt><dd>{{ reasonLabel(item().reasonCode, item().eventType) }} ({{ item().reasonCode }})</dd></div>\n        <div><dt>IP</dt><dd>{{ item().ip || \"\u2014\" }}</dd></div>\n        <div><dt>Subred</dt><dd>{{ item().subnet || \"\u2014\" }}</dd></div>\n        <div><dt>Pa\u00EDs</dt><dd>{{ item().country || \"\u2014\" }}{{ item().countrySource ? \" \u00B7 \" + item().countrySource : \"\" }}</dd></div>\n        <div><dt>Captcha</dt><dd>{{ captchaLabel(item()) }}</dd></div>\n        <div><dt>Ruta</dt><dd>{{ item().requestPath || \"\u2014\" }}</dd></div>\n        <div><dt>Request ID</dt><dd>{{ item().requestId || \"\u2014\" }}</dd></div>\n        <div><dt>Usuario</dt><dd>{{ item().userId ?? \"\u2014\" }}</dd></div>\n        <div><dt>Revisi\u00F3n</dt><dd>{{ reviewLabels[item().reviewStatus] || \"Sin revisar\" }}{{ item().reviewedAt ? \" \u00B7 \" + (item().reviewedAt | date: \"d MMM yyyy\" : \"\" : \"es-CO\") : \"\" }}</dd></div>\n        <div class=\"security-field--wide\">\n          <dt>Se\u00F1ales</dt>\n          <dd>\n            @if (item().signals.length) {\n              {{ item().signals.length }} detectada{{ item().signals.length === 1 ? \"\" : \"s\" }}:\n              @for (signal of item().signals; track signal) {\n                <span class=\"security-tag security-tag--warning\">{{ signalLabel(signal) }}</span>\n              }\n            } @else {\n              Ninguna\n            }\n          </dd>\n        </div>\n        <div class=\"security-field--wide\"><dt>Navegador</dt><dd>{{ item().userAgent || \"\u2014\" }}</dd></div>\n        @if (item().reasonDetail) {\n          <div class=\"security-field--wide\"><dt>Detalle</dt><dd>{{ item().reasonDetail }}</dd></div>\n        }\n        @if (item().reviewNotes) {\n          <div class=\"security-field--wide\"><dt>Notas de revisi\u00F3n</dt><dd>{{ item().reviewNotes }}</dd></div>\n        }\n        @if (item().blocked) {\n          <div><dt>Bloqueado</dt><dd>{{ item().blockedAt ? (item().blockedAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\") : \"S\u00ED\" }}</dd></div>\n          <div><dt>Decisi\u00F3n original</dt><dd>{{ previousDecisionLabel(item()) }}</dd></div>\n          @if (item().blockRefs.length) {\n            <div class=\"security-field--wide\">\n              <dt>Bloqueos aplicados</dt>\n              <dd>\n                @for (ref of item().blockRefs; track ref.blockId) {\n                  <span class=\"security-tag security-tag--blocked\">{{ ref.kind }}: {{ ref.value }}</span>\n                }\n              </dd>\n            </div>\n          }\n          @if (item().blockNotes) {\n            <div class=\"security-field--wide\"><dt>Notas del bloqueo</dt><dd>{{ item().blockNotes }}</dd></div>\n          }\n        }\n      </dl>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\">Cerrar</button>\n        @if (item().blocked) {\n          <button class=\"button button-primary\" type=\"button\" (click)=\"unblock.emit(item())\"><i class=\"pi pi-lock-open\"></i> Desbloquear</button>\n        } @else {\n          <button class=\"button button-primary\" type=\"button\" (click)=\"block.emit(item())\"><i class=\"pi pi-ban\"></i> Bloquear</button>\n        }\n      </div>\n    </div>\n  </section>\n</div>\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditDetailDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-audit-detail-dialog", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-detail-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">INTENTO DE ACCESO #{{ item().id }}</p>\n        <h2 id=\"audit-detail-title\">{{ decisionLabels[item().decision] }}</h2>\n        <p>{{ item().email || \"Sin correo\" }}</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      <dl class=\"security-detail-list\">\n        <div><dt>Fecha</dt><dd>{{ item().createdAt | date: \"d MMM yyyy, HH:mm:ss\" : \"\" : \"es-CO\" }}</dd></div>\n        <div><dt>Evento</dt><dd>{{ eventLabel(item().eventType) }}</dd></div>\n        <div><dt>Motivo</dt><dd>{{ reasonLabel(item().reasonCode, item().eventType) }} ({{ item().reasonCode }})</dd></div>\n        <div><dt>IP</dt><dd>{{ item().ip || \"\u2014\" }}</dd></div>\n        <div><dt>Subred</dt><dd>{{ item().subnet || \"\u2014\" }}</dd></div>\n        <div><dt>Pa\u00EDs</dt><dd>{{ item().country || \"\u2014\" }}{{ item().countrySource ? \" \u00B7 \" + item().countrySource : \"\" }}</dd></div>\n        <div><dt>Captcha</dt><dd>{{ captchaLabel(item()) }}</dd></div>\n        <div><dt>Ruta</dt><dd>{{ item().requestPath || \"\u2014\" }}</dd></div>\n        <div><dt>Request ID</dt><dd>{{ item().requestId || \"\u2014\" }}</dd></div>\n        <div><dt>Usuario</dt><dd>{{ item().userId ?? \"\u2014\" }}</dd></div>\n        <div><dt>Revisi\u00F3n</dt><dd>{{ reviewLabels[item().reviewStatus] || \"Sin revisar\" }}{{ item().reviewedAt ? \" \u00B7 \" + (item().reviewedAt | date: \"d MMM yyyy\" : \"\" : \"es-CO\") : \"\" }}</dd></div>\n        <div class=\"security-field--wide\">\n          <dt>Se\u00F1ales</dt>\n          <dd>\n            @if (item().signals.length) {\n              {{ item().signals.length }} detectada{{ item().signals.length === 1 ? \"\" : \"s\" }}:\n              @for (signal of item().signals; track signal) {\n                <span class=\"security-tag security-tag--warning\">{{ signalLabel(signal) }}</span>\n              }\n            } @else {\n              Ninguna\n            }\n          </dd>\n        </div>\n        <div class=\"security-field--wide\"><dt>Navegador</dt><dd>{{ item().userAgent || \"\u2014\" }}</dd></div>\n        @if (item().reasonDetail) {\n          <div class=\"security-field--wide\"><dt>Detalle</dt><dd>{{ item().reasonDetail }}</dd></div>\n        }\n        @if (item().reviewNotes) {\n          <div class=\"security-field--wide\"><dt>Notas de revisi\u00F3n</dt><dd>{{ item().reviewNotes }}</dd></div>\n        }\n        @if (item().blocked) {\n          <div><dt>Bloqueado</dt><dd>{{ item().blockedAt ? (item().blockedAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\") : \"S\u00ED\" }}</dd></div>\n          <div><dt>Decisi\u00F3n original</dt><dd>{{ previousDecisionLabel(item()) }}</dd></div>\n          @if (item().blockRefs.length) {\n            <div class=\"security-field--wide\">\n              <dt>Bloqueos aplicados</dt>\n              <dd>\n                @for (ref of item().blockRefs; track ref.blockId) {\n                  <span class=\"security-tag security-tag--blocked\">{{ ref.kind }}: {{ ref.value }}</span>\n                }\n              </dd>\n            </div>\n          }\n          @if (item().blockNotes) {\n            <div class=\"security-field--wide\"><dt>Notas del bloqueo</dt><dd>{{ item().blockNotes }}</dd></div>\n          }\n        }\n      </dl>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\">Cerrar</button>\n        @if (item().blocked) {\n          <button class=\"button button-primary\" type=\"button\" (click)=\"unblock.emit(item())\"><i class=\"pi pi-lock-open\"></i> Desbloquear</button>\n        } @else {\n          <button class=\"button button-primary\" type=\"button\" (click)=\"block.emit(item())\"><i class=\"pi pi-ban\"></i> Bloquear</button>\n        }\n      </div>\n    </div>\n  </section>\n</div>\n" }]
        }], propDecorators: { item: [{ type: i0.Input, args: [{ isSignal: true, alias: "item", required: true }] }], close: [{ type: i0.Output, args: ["close"] }], block: [{ type: i0.Output, args: ["block"] }], unblock: [{ type: i0.Output, args: ["unblock"] }] } });

/** Formulario para bloquear el correo, dominio, IP o subred de un intento. */
class SecurityAuditBlockDialogComponent {
    target = input.required(...(ngDevMode ? [{ debugName: "target" }] : /* istanbul ignore next */ []));
    reasons = BLOCK_REASONS;
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    error = input("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    submitBlock = output();
    close = output();
    scope = "email";
    reason = "manual";
    notes = "";
    value() {
        const item = this.target();
        if (this.scope === "email")
            return item.email;
        if (this.scope === "ip")
            return item.ip ?? "";
        if (this.scope === "subnet")
            return item.subnet ?? "";
        return item.emailDomain || item.email.split("@")[1] || "";
    }
    submit() {
        const value = this.value();
        if (!value)
            return;
        this.submitBlock.emit({
            value,
            kind: this.scope === "subnet" ? "cidr" : this.scope,
            reason: this.reason,
            notes: this.notes.trim() || undefined,
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditBlockDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityAuditBlockDialogComponent, isStandalone: true, selector: "app-security-audit-block-dialog", inputs: { target: { classPropertyName: "target", publicName: "target", isSignal: true, isRequired: true, transformFunction: null }, saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null }, error: { classPropertyName: "error", publicName: "error", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { submitBlock: "submitBlock", close: "close" }, ngImport: i0, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-block-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">BLOQUEAR ACCESO</p>\n        <h2 id=\"audit-block-title\">Bloquear intento</h2>\n        <p>{{ target().email || target().ip || \"Intento sin datos\" }}</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      <div class=\"security-form\">\n        <label class=\"security-field\">\n          <span>Tipo de bloqueo <b>*</b></span>\n          <select [(ngModel)]=\"scope\" name=\"blockScope\">\n            <option value=\"email\">Correo exacto</option>\n            <option value=\"domain\">Dominio del correo</option>\n            <option value=\"ip\">IP exacta</option>\n            <option value=\"subnet\">Subred /24</option>\n          </select>\n        </label>\n        <label class=\"security-field\">\n          <span>Motivo <b>*</b></span>\n          <select [(ngModel)]=\"reason\" name=\"blockReason\">\n            @for (item of reasons; track item.value) {\n              <option [value]=\"item.value\">{{ item.label }}</option>\n            }\n          </select>\n        </label>\n        <label class=\"security-field security-field--wide\">\n          <span>Valor a bloquear <b>*</b></span>\n          <input [value]=\"value()\" readonly aria-readonly=\"true\" />\n          <small>El valor se toma del intento auditado. Al bloquear, la decisi\u00F3n cambia a bloqueado y se revocan las sesiones del usuario.</small>\n        </label>\n        <label class=\"security-field security-field--wide\">\n          <span>Notas</span>\n          <textarea [(ngModel)]=\"notes\" name=\"blockNotes\" maxlength=\"500\" placeholder=\"Contexto del bloqueo (opcional)\"></textarea>\n        </label>\n      </div>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving()\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-ban]=\"!saving()\"></i>\n          {{ saving() ? \"Bloqueando\u2026\" : \"Bloquear\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditBlockDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-audit-block-dialog", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-block-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">BLOQUEAR ACCESO</p>\n        <h2 id=\"audit-block-title\">Bloquear intento</h2>\n        <p>{{ target().email || target().ip || \"Intento sin datos\" }}</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      <div class=\"security-form\">\n        <label class=\"security-field\">\n          <span>Tipo de bloqueo <b>*</b></span>\n          <select [(ngModel)]=\"scope\" name=\"blockScope\">\n            <option value=\"email\">Correo exacto</option>\n            <option value=\"domain\">Dominio del correo</option>\n            <option value=\"ip\">IP exacta</option>\n            <option value=\"subnet\">Subred /24</option>\n          </select>\n        </label>\n        <label class=\"security-field\">\n          <span>Motivo <b>*</b></span>\n          <select [(ngModel)]=\"reason\" name=\"blockReason\">\n            @for (item of reasons; track item.value) {\n              <option [value]=\"item.value\">{{ item.label }}</option>\n            }\n          </select>\n        </label>\n        <label class=\"security-field security-field--wide\">\n          <span>Valor a bloquear <b>*</b></span>\n          <input [value]=\"value()\" readonly aria-readonly=\"true\" />\n          <small>El valor se toma del intento auditado. Al bloquear, la decisi\u00F3n cambia a bloqueado y se revocan las sesiones del usuario.</small>\n        </label>\n        <label class=\"security-field security-field--wide\">\n          <span>Notas</span>\n          <textarea [(ngModel)]=\"notes\" name=\"blockNotes\" maxlength=\"500\" placeholder=\"Contexto del bloqueo (opcional)\"></textarea>\n        </label>\n      </div>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving()\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-ban]=\"!saving()\"></i>\n          {{ saving() ? \"Bloqueando\u2026\" : \"Bloquear\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n" }]
        }], propDecorators: { target: [{ type: i0.Input, args: [{ isSignal: true, alias: "target", required: true }] }], saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], error: [{ type: i0.Input, args: [{ isSignal: true, alias: "error", required: false }] }], submitBlock: [{ type: i0.Output, args: ["submitBlock"] }], close: [{ type: i0.Output, args: ["close"] }] } });

/** Confirmación de bloqueo en lote de los intentos seleccionados. */
class SecurityAuditBulkDialogComponent {
    count = input.required(...(ngDevMode ? [{ debugName: "count" }] : /* istanbul ignore next */ []));
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    error = input("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    submitBulk = output();
    close = output();
    includeSubnet = false;
    submit() {
        this.submitBulk.emit(this.includeSubnet);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditBulkDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityAuditBulkDialogComponent, isStandalone: true, selector: "app-security-audit-bulk-dialog", inputs: { count: { classPropertyName: "count", publicName: "count", isSignal: true, isRequired: true, transformFunction: null }, saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null }, error: { classPropertyName: "error", publicName: "error", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { submitBulk: "submitBulk", close: "close" }, ngImport: i0, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-bulk-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">BLOQUEO EN LOTE</p>\n        <h2 id=\"audit-bulk-title\">{{ count() }} intentos</h2>\n        <p>Se bloquean los correos, dominios e IPs de los intentos seleccionados.</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      <div class=\"security-form\">\n        <label class=\"security-switch security-field--wide\">\n          <input type=\"checkbox\" [(ngModel)]=\"includeSubnet\" name=\"bulkIncludeSubnet\" />\n          <span>\n            <strong>Bloquear tambi\u00E9n la subred /24</strong>\n            <small>\u00DAtil contra granjas de bots; puede afectar vecinos de red leg\u00EDtimos.</small>\n          </span>\n        </label>\n      </div>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving()\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-ban]=\"!saving()\"></i>\n          {{ saving() ? \"Bloqueando\u2026\" : \"Bloquear indicadores\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.CheckboxControlValueAccessor, selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditBulkDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-audit-bulk-dialog", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-bulk-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">BLOQUEO EN LOTE</p>\n        <h2 id=\"audit-bulk-title\">{{ count() }} intentos</h2>\n        <p>Se bloquean los correos, dominios e IPs de los intentos seleccionados.</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      <div class=\"security-form\">\n        <label class=\"security-switch security-field--wide\">\n          <input type=\"checkbox\" [(ngModel)]=\"includeSubnet\" name=\"bulkIncludeSubnet\" />\n          <span>\n            <strong>Bloquear tambi\u00E9n la subred /24</strong>\n            <small>\u00DAtil contra granjas de bots; puede afectar vecinos de red leg\u00EDtimos.</small>\n          </span>\n        </label>\n      </div>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving()\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-ban]=\"!saving()\"></i>\n          {{ saving() ? \"Bloqueando\u2026\" : \"Bloquear indicadores\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n" }]
        }], propDecorators: { count: [{ type: i0.Input, args: [{ isSignal: true, alias: "count", required: true }] }], saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], error: [{ type: i0.Input, args: [{ isSignal: true, alias: "error", required: false }] }], submitBulk: [{ type: i0.Output, args: ["submitBulk"] }], close: [{ type: i0.Output, args: ["close"] }] } });

/**
 * Confirmación de limpieza manual de intentos. Exige escribir PURGAR para
 * evitar borrados accidentales.
 */
class SecurityAuditPurgeDialogComponent {
    mode = input.required(...(ngDevMode ? [{ debugName: "mode" }] : /* istanbul ignore next */ []));
    count = input(0, ...(ngDevMode ? [{ debugName: "count" }] : /* istanbul ignore next */ []));
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    error = input("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    confirm = output();
    close = output();
    confirmation = signal("", ...(ngDevMode ? [{ debugName: "confirmation" }] : /* istanbul ignore next */ []));
    olderDays = 30;
    canConfirm() {
        const daysOk = !this.modeIsOlder() || (Number.isInteger(this.olderDays) && this.olderDays >= 1 && this.olderDays <= 3650);
        return this.confirmation().trim().toUpperCase() === "PURGAR" && daysOk;
    }
    modeIsOlder() {
        return this.mode() === "older";
    }
    submit() {
        if (!this.canConfirm())
            return;
        this.confirm.emit(this.modeIsOlder() ? this.olderDays : undefined);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditPurgeDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityAuditPurgeDialogComponent, isStandalone: true, selector: "app-security-audit-purge-dialog", inputs: { mode: { classPropertyName: "mode", publicName: "mode", isSignal: true, isRequired: true, transformFunction: null }, count: { classPropertyName: "count", publicName: "count", isSignal: true, isRequired: false, transformFunction: null }, saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null }, error: { classPropertyName: "error", publicName: "error", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { confirm: "confirm", close: "close" }, ngImport: i0, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-purge-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">LIMPIEZA MANUAL</p>\n        <h2 id=\"audit-purge-title\">Eliminar intentos</h2>\n        <p>\n          @if (mode() === \"all\") {\n            Se eliminar\u00E1n todos los intentos de acceso, sin importar los filtros.\n          } @else if (mode() === \"older\") {\n            Se eliminar\u00E1n los intentos con m\u00E1s de {{ olderDays }} d\u00EDa{{ olderDays === 1 ? \"\" : \"s\" }} de antig\u00FCedad.\n          } @else if (count() === 1) {\n            Se eliminar\u00E1 1 intento seleccionado.\n          } @else {\n            Se eliminar\u00E1n {{ count() }} intentos seleccionados.\n          }\n          Esta acci\u00F3n no se puede deshacer.\n        </p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\" [disabled]=\"saving()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      <p class=\"security-purge-note\">\n        <i class=\"pi pi-exclamation-triangle\" aria-hidden=\"true\"></i>\n        La evidencia de estos intentos se borrar\u00E1 de forma definitiva.\n      </p>\n      @if (modeIsOlder()) {\n        <label class=\"security-field security-field--wide\">\n          <span>Eliminar intentos con m\u00E1s de (d\u00EDas)</span>\n          <input type=\"number\" min=\"1\" max=\"3650\" step=\"1\" [(ngModel)]=\"olderDays\" name=\"purgeOlderDays\" />\n          <small>Rango permitido: 1 a 3650 d\u00EDas.</small>\n        </label>\n      }\n      <label class=\"security-field security-field--wide\">\n        <span>Escribe <b>PURGAR</b> para confirmar</span>\n        <input [(ngModel)]=\"confirmation\" name=\"purgeConfirmation\" autocomplete=\"off\" placeholder=\"PURGAR\" />\n      </label>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving() || !canConfirm()\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-trash]=\"!saving()\"></i>\n          {{ saving() ? \"Eliminando\u2026\" : \"Eliminar\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NumberValueAccessor, selector: "input[type=number][formControlName],input[type=number][formControl],input[type=number][ngModel]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MinValidator, selector: "input[type=number][min][formControlName],input[type=number][min][formControl],input[type=number][min][ngModel]", inputs: ["min"] }, { kind: "directive", type: i1.MaxValidator, selector: "input[type=number][max][formControlName],input[type=number][max][formControl],input[type=number][max][ngModel]", inputs: ["max"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditPurgeDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-audit-purge-dialog", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"audit-purge-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">LIMPIEZA MANUAL</p>\n        <h2 id=\"audit-purge-title\">Eliminar intentos</h2>\n        <p>\n          @if (mode() === \"all\") {\n            Se eliminar\u00E1n todos los intentos de acceso, sin importar los filtros.\n          } @else if (mode() === \"older\") {\n            Se eliminar\u00E1n los intentos con m\u00E1s de {{ olderDays }} d\u00EDa{{ olderDays === 1 ? \"\" : \"s\" }} de antig\u00FCedad.\n          } @else if (count() === 1) {\n            Se eliminar\u00E1 1 intento seleccionado.\n          } @else {\n            Se eliminar\u00E1n {{ count() }} intentos seleccionados.\n          }\n          Esta acci\u00F3n no se puede deshacer.\n        </p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\" [disabled]=\"saving()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      <p class=\"security-purge-note\">\n        <i class=\"pi pi-exclamation-triangle\" aria-hidden=\"true\"></i>\n        La evidencia de estos intentos se borrar\u00E1 de forma definitiva.\n      </p>\n      @if (modeIsOlder()) {\n        <label class=\"security-field security-field--wide\">\n          <span>Eliminar intentos con m\u00E1s de (d\u00EDas)</span>\n          <input type=\"number\" min=\"1\" max=\"3650\" step=\"1\" [(ngModel)]=\"olderDays\" name=\"purgeOlderDays\" />\n          <small>Rango permitido: 1 a 3650 d\u00EDas.</small>\n        </label>\n      }\n      <label class=\"security-field security-field--wide\">\n        <span>Escribe <b>PURGAR</b> para confirmar</span>\n        <input [(ngModel)]=\"confirmation\" name=\"purgeConfirmation\" autocomplete=\"off\" placeholder=\"PURGAR\" />\n      </label>\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving() || !canConfirm()\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-trash]=\"!saving()\"></i>\n          {{ saving() ? \"Eliminando\u2026\" : \"Eliminar\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n" }]
        }], propDecorators: { mode: [{ type: i0.Input, args: [{ isSignal: true, alias: "mode", required: true }] }], count: [{ type: i0.Input, args: [{ isSignal: true, alias: "count", required: false }] }], saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], error: [{ type: i0.Input, args: [{ isSignal: true, alias: "error", required: false }] }], confirm: [{ type: i0.Output, args: ["confirm"] }], close: [{ type: i0.Output, args: ["close"] }] } });

const REASON_OPTIONS = Object.entries(REASON_LABELS).map(([value, label]) => ({ value, label }));
class SecurityAuditComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    decisionLabels = DECISION_LABELS;
    reviewLabels = REVIEW_LABELS;
    reasonOptions = REASON_OPTIONS;
    eventOptions = [
        { value: "", label: "Todos los eventos" },
        ...Object.entries(AUDIT_EVENT_LABELS).map(([value, label]) => ({ value, label: value === "registration" ? "Registros" : "Inicios de sesión" })),
    ];
    service = inject(PlatformSecurityService);
    notifications = inject(NotificationService);
    items = signal([], ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    stats = signal(null, ...(ngDevMode ? [{ debugName: "stats" }] : /* istanbul ignore next */ []));
    search = "";
    eventType = "";
    decision = "";
    reasonCode = "";
    country = "";
    reviewStatus = "";
    onlySuspicious = false;
    from = "";
    to = "";
    selectedIds = signal([], ...(ngDevMode ? [{ debugName: "selectedIds" }] : /* istanbul ignore next */ []));
    selectedCount = computed(() => this.selectedIds().length, ...(ngDevMode ? [{ debugName: "selectedCount" }] : /* istanbul ignore next */ []));
    selected = signal(null, ...(ngDevMode ? [{ debugName: "selected" }] : /* istanbul ignore next */ []));
    blockTarget = signal(null, ...(ngDevMode ? [{ debugName: "blockTarget" }] : /* istanbul ignore next */ []));
    blockError = signal("", ...(ngDevMode ? [{ debugName: "blockError" }] : /* istanbul ignore next */ []));
    savingBlock = signal(false, ...(ngDevMode ? [{ debugName: "savingBlock" }] : /* istanbul ignore next */ []));
    unblockingId = signal(null, ...(ngDevMode ? [{ debugName: "unblockingId" }] : /* istanbul ignore next */ []));
    bulkOpen = signal(false, ...(ngDevMode ? [{ debugName: "bulkOpen" }] : /* istanbul ignore next */ []));
    bulkError = signal("", ...(ngDevMode ? [{ debugName: "bulkError" }] : /* istanbul ignore next */ []));
    bulkSaving = signal(false, ...(ngDevMode ? [{ debugName: "bulkSaving" }] : /* istanbul ignore next */ []));
    purgeOpen = signal(false, ...(ngDevMode ? [{ debugName: "purgeOpen" }] : /* istanbul ignore next */ []));
    purgeMode = signal("selected", ...(ngDevMode ? [{ debugName: "purgeMode" }] : /* istanbul ignore next */ []));
    purgeError = signal("", ...(ngDevMode ? [{ debugName: "purgeError" }] : /* istanbul ignore next */ []));
    purgeSaving = signal(false, ...(ngDevMode ? [{ debugName: "purgeSaving" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
        this.loadStats();
    }
    load() {
        const query = this.filters();
        this.loading.set(true);
        this.error.set("");
        this.service.listRegistrations({
            ...query,
            page: this.page(),
            limit: this.pageSize,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.items.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.selectedIds.set([]);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.error.set(error?.error?.message || "No se pudo cargar la auditoría.");
            },
        });
    }
    loadStats() {
        this.service.registrationStats(this.filters()).subscribe({
            next: (response) => this.stats.set(response.data),
            error: () => this.stats.set(null),
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
        this.loadStats();
    }
    clearFilters() {
        this.search = "";
        this.eventType = "";
        this.decision = "";
        this.reasonCode = "";
        this.country = "";
        this.reviewStatus = "";
        this.onlySuspicious = false;
        this.from = "";
        this.to = "";
        this.applyFilters();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    isSelected(id) {
        return this.selectedIds().includes(id);
    }
    toggleSelection(id) {
        this.selectedIds.update((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
    }
    toggleAll() {
        const ids = this.items().map((item) => item.id);
        this.selectedIds.set(this.selectedIds().length === ids.length ? [] : ids);
    }
    openDetail(item) {
        this.selected.set(item);
    }
    closeDetail() {
        this.selected.set(null);
    }
    openBlock(item) {
        this.blockTarget.set(item);
        this.blockError.set("");
    }
    closeBlock() {
        if (this.savingBlock())
            return;
        this.blockTarget.set(null);
    }
    submitBlock(request) {
        const target = this.blockTarget();
        if (!target)
            return;
        if (!request.value) {
            this.blockError.set("El intento no tiene el dato necesario para bloquear.");
            return;
        }
        this.savingBlock.set(true);
        this.blockError.set("");
        this.service.blockRegistration(target.id, {
            scope: request.kind === "cidr" ? "subnet" : request.kind,
            reason: request.reason,
            notes: request.notes,
        }).subscribe({
            next: () => {
                this.savingBlock.set(false);
                this.notifications.success("Intento bloqueado", "La decisión quedó bloqueada y las sesiones del usuario fueron revocadas.");
                this.blockTarget.set(null);
                this.load();
                this.loadStats();
            },
            error: (error) => {
                this.savingBlock.set(false);
                this.blockError.set(error?.error?.message || "No se pudo bloquear el intento.");
            },
        });
    }
    /** Desactiva el bloqueo del intento y restaura su decisión original. */
    unblock(item) {
        if (this.unblockingId() !== null)
            return;
        this.unblockingId.set(item.id);
        this.service.unblockRegistration(item.id).subscribe({
            next: () => {
                this.unblockingId.set(null);
                this.notifications.success("Intento desbloqueado", "El bloqueo se desactivó y la decisión original fue restaurada.");
                this.load();
                this.loadStats();
            },
            error: (error) => {
                this.unblockingId.set(null);
                this.notifications.error("No se pudo desbloquear", error?.error?.message || "Intenta de nuevo en unos segundos.");
            },
        });
    }
    /** Revisa uno o varios intentos seleccionados. */
    reviewSelection(status) {
        const ids = this.selectedIds();
        if (!ids.length)
            return;
        let pending = ids.length;
        let failed = 0;
        for (const id of ids) {
            this.service.reviewRegistration(id, { reviewStatus: status }).subscribe({
                next: () => {
                    pending -= 1;
                    if (pending === 0)
                        this.finishReview(failed);
                },
                error: () => {
                    pending -= 1;
                    failed += 1;
                    if (pending === 0)
                        this.finishReview(failed);
                },
            });
        }
    }
    openPurge(mode) {
        if (mode === "selected" && !this.selectedIds().length)
            return;
        this.purgeMode.set(mode);
        this.purgeError.set("");
        this.purgeOpen.set(true);
    }
    closePurge() {
        if (this.purgeSaving())
            return;
        this.purgeOpen.set(false);
    }
    submitPurge(olderDays) {
        this.purgeSaving.set(true);
        this.purgeError.set("");
        const body = this.purgeMode() === "all"
            ? { all: true }
            : this.purgeMode() === "older"
                ? { olderThanDays: Number(olderDays) }
                : { ids: this.selectedIds() };
        this.service.purgeRegistrations(body).subscribe({
            next: (response) => {
                this.purgeSaving.set(false);
                this.purgeOpen.set(false);
                this.selectedIds.set([]);
                this.notifications.success("Intentos eliminados", `${response.data.deleted} registros borrados.`);
                this.load();
                this.loadStats();
            },
            error: (error) => {
                this.purgeSaving.set(false);
                this.purgeError.set(error?.error?.message || "No se pudieron eliminar los intentos.");
            },
        });
    }
    openBulk() {
        if (!this.selectedCount())
            return;
        this.bulkError.set("");
        this.bulkOpen.set(true);
    }
    closeBulk() {
        if (this.bulkSaving())
            return;
        this.bulkOpen.set(false);
    }
    submitBulk(includeSubnet) {
        const ids = this.selectedIds();
        if (!ids.length)
            return;
        this.bulkSaving.set(true);
        this.bulkError.set("");
        this.service.bulkBlockRegistrations({
            ids,
            includeSubnet,
            blockEmail: true,
            blockIp: true,
            notes: "Bloqueo desde intento de acceso",
        }).subscribe({
            next: (response) => {
                this.bulkSaving.set(false);
                this.bulkOpen.set(false);
                const { emails, domains, ips, skipped, blocked } = response.data;
                this.notifications.success("Intentos bloqueados", `${blocked} intento${blocked === 1 ? "" : "s"} · ${emails} correos · ${domains} dominios · ${ips} IPs${skipped ? ` · ${skipped} ya existían` : ""}`);
                this.load();
                this.loadStats();
            },
            error: (error) => {
                this.bulkSaving.set(false);
                this.bulkError.set(error?.error?.message || "No se pudieron bloquear los indicadores.");
            },
        });
    }
    exportCsv() {
        this.service.exportRegistrations(this.filters()).subscribe({
            next: (blob) => {
                const url = URL.createObjectURL(blob);
                const link = document.createElement("a");
                link.href = url;
                link.download = "intentos-acceso.csv";
                link.click();
                URL.revokeObjectURL(url);
            },
            error: () => this.notifications.error("No se pudo exportar", "Intenta de nuevo en unos segundos."),
        });
    }
    reasonLabel = reasonLabel;
    signalLabel = signalLabel;
    eventLabel = eventLabel;
    filters() {
        return {
            search: this.search.trim() || undefined,
            eventType: this.eventType || undefined,
            decision: this.decision || undefined,
            reasonCode: this.reasonCode || undefined,
            country: this.country.trim() || undefined,
            reviewStatus: this.reviewStatus || undefined,
            onlySuspicious: this.onlySuspicious ? "true" : undefined,
            from: this.from ? `${this.from}T00:00:00.000Z` : undefined,
            to: this.to ? `${this.to}T23:59:59.999Z` : undefined,
        };
    }
    finishReview(failed) {
        if (failed) {
            this.notifications.error("Revisión parcial", `${failed} intentos no se pudieron actualizar.`);
        }
        else {
            this.notifications.success("Intentos actualizados", "El estado de revisión quedó guardado.");
        }
        this.load();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityAuditComponent, isStandalone: true, selector: "app-security-audit", ngImport: i0, template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">AUDITOR\u00CDA</p>\n    <h2>Intentos de acceso</h2>\n    <p>Registros e inicios de sesi\u00F3n: IP, pa\u00EDs, captcha, se\u00F1ales de bot y decisi\u00F3n.</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"exportCsv()\">\n      <i class=\"pi pi-download\" aria-hidden=\"true\"></i>\n      Exportar\n    </button>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openPurge('older')\" [disabled]=\"total() === 0\">\n      <i class=\"pi pi-calendar-times\" aria-hidden=\"true\"></i>\n      Purgar antiguos\n    </button>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openPurge('all')\" [disabled]=\"total() === 0\">\n      <i class=\"pi pi-trash\" aria-hidden=\"true\"></i>\n      Purgar todos\n    </button>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n      <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n      Actualizar\n    </button>\n  </div>\n</div>\n\n@if (stats(); as summary) {\n  <app-security-audit-stats [summary]=\"summary\" />\n}\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-history\" aria-hidden=\"true\"></i></span>\n      <strong>Registros</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar correo, IP o detalle\" aria-label=\"Buscar registros\" />\n      <select [(ngModel)]=\"eventType\" name=\"eventType\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo de evento\">\n        @for (event of eventOptions; track event.value) {\n          <option [value]=\"event.value\">{{ event.label }}</option>\n        }\n      </select>\n      <select [(ngModel)]=\"decision\" name=\"decision\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por decisi\u00F3n\">\n        <option value=\"\">Todas las decisiones</option>\n        <option value=\"allowed\">Permitidos</option>\n        <option value=\"rejected\">Rechazados</option>\n        <option value=\"blocked\">Bloqueados</option>\n      </select>\n      <select [(ngModel)]=\"reasonCode\" name=\"reasonCode\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por motivo\">\n        <option value=\"\">Todos los motivos</option>\n        @for (reason of reasonOptions; track reason.value) {\n          <option [value]=\"reason.value\">{{ reason.label }}</option>\n        }\n      </select>\n      <select [(ngModel)]=\"reviewStatus\" name=\"reviewStatus\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por revisi\u00F3n\">\n        <option value=\"\">Cualquier revisi\u00F3n</option>\n        <option value=\"pending\">Sin revisar</option>\n        <option value=\"reviewed\">Revisados</option>\n        <option value=\"dismissed\">Descartados</option>\n      </select>\n      <input [(ngModel)]=\"country\" name=\"country\" (keyup.enter)=\"applyFilters()\" maxlength=\"2\" placeholder=\"Pa\u00EDs (CO)\" aria-label=\"Filtrar por pa\u00EDs\" />\n      <input type=\"date\" [(ngModel)]=\"from\" name=\"from\" (change)=\"applyFilters()\" aria-label=\"Desde\" />\n      <input type=\"date\" [(ngModel)]=\"to\" name=\"to\" (change)=\"applyFilters()\" aria-label=\"Hasta\" />\n      <label class=\"security-inline-check\">\n        <input type=\"checkbox\" [(ngModel)]=\"onlySuspicious\" name=\"onlySuspicious\" (ngModelChange)=\"applyFilters()\" />\n        Solo sospechosos\n      </label>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\" aria-hidden=\"true\"></i> Buscar</button>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"clearFilters()\"><i class=\"pi pi-filter-slash\" aria-hidden=\"true\"></i> Limpiar</button>\n    </div>\n  </div>\n\n  @if (selectedCount() > 0) {\n    <div class=\"security-bulk-bar\">\n      <strong>{{ selectedCount() }} seleccionado{{ selectedCount() === 1 ? \"\" : \"s\" }}</strong>\n      <div class=\"security-table-actions\">\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reviewSelection('reviewed')\"><i class=\"pi pi-check\"></i> Marcar revisado</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reviewSelection('dismissed')\"><i class=\"pi pi-eye-slash\"></i> Descartar</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"openBulk()\"><i class=\"pi pi-ban\"></i> Bloquear indicadores</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"openPurge('selected')\"><i class=\"pi pi-trash\"></i> Eliminar</button>\n      </div>\n    </div>\n  }\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando auditor\u00EDa\u2026</span>\n    </div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n      <strong>No se pudo abrir la auditor\u00EDa</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"security-check-cell\">\n              <input type=\"checkbox\" [checked]=\"selectedCount() === items().length\" (change)=\"toggleAll()\" aria-label=\"Seleccionar todos\" />\n            </th>\n            <th scope=\"col\">FECHA</th>\n            <th scope=\"col\">EVENTO</th>\n            <th scope=\"col\">CORREO</th>\n            <th scope=\"col\">IP</th>\n            <th scope=\"col\">PA\u00CDS</th>\n            <th scope=\"col\">DECISI\u00D3N</th>\n            <th scope=\"col\">MOTIVO</th>\n            <th scope=\"col\">SE\u00D1ALES</th>\n            <th scope=\"col\">REVISI\u00D3N</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Seleccionar\" class=\"security-check-cell\">\n                <input type=\"checkbox\" [checked]=\"isSelected(item.id)\" (change)=\"toggleSelection(item.id)\" [attr.aria-label]=\"'Seleccionar intento ' + item.id\" />\n              </td>\n              <td data-label=\"Fecha\">{{ item.createdAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\" }}</td>\n              <td data-label=\"Evento\"><span class=\"security-tag\">{{ eventLabel(item.eventType) }}</span></td>\n              <td data-label=\"Correo\">\n                <strong>{{ item.email || \"\u2014\" }}</strong>\n                @if (item.emailDomain) { <small class=\"table-subtext\">{{ item.emailDomain }}</small> }\n              </td>\n              <td data-label=\"IP\">{{ item.ip || \"\u2014\" }}</td>\n              <td data-label=\"Pa\u00EDs\">{{ item.country || \"\u2014\" }}@if (item.countrySource) { <small class=\"table-subtext\">{{ item.countrySource }}</small> }</td>\n              <td data-label=\"Decisi\u00F3n\">\n                <span class=\"security-tag\"\n                  [class.security-tag--allowed]=\"item.decision === 'allowed'\"\n                  [class.security-tag--rejected]=\"item.decision === 'rejected'\"\n                  [class.security-tag--blocked]=\"item.decision === 'blocked'\">\n                  {{ decisionLabels[item.decision] }}\n                </span>\n                @if (item.blocked) { <small class=\"table-subtext\">{{ item.blockNotes || \"Bloqueo administrativo\" }}</small> }\n              </td>\n              <td data-label=\"Motivo\">{{ reasonLabel(item.reasonCode, item.eventType) }}</td>\n              <td data-label=\"Se\u00F1ales\">\n                @if (item.signals.length) {\n                  <div class=\"security-signals\">\n                    @for (signal of item.signals; track signal) {\n                      <span class=\"security-tag security-tag--warning\">{{ signalLabel(signal) }}</span>\n                    }\n                  </div>\n                } @else {\n                  \u2014\n                }\n              </td>\n              <td data-label=\"Revisi\u00F3n\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.reviewStatus === 'reviewed'\" [class.security-tag--inactive]=\"item.reviewStatus === 'dismissed'\">\n                  {{ reviewLabels[item.reviewStatus] || \"Sin revisar\" }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" title=\"Ver detalle\" aria-label=\"Ver detalle\" (click)=\"openDetail(item)\"><i class=\"pi pi-eye\"></i></button>\n                  @if (item.blocked) {\n                    <button class=\"icon-button\" type=\"button\" title=\"Desbloquear\" aria-label=\"Desbloquear\" (click)=\"unblock(item)\" [disabled]=\"unblockingId() !== null\">\n                      <i class=\"pi\" [class.pi-spin]=\"unblockingId() === item.id\" [class.pi-spinner]=\"unblockingId() === item.id\" [class.pi-lock-open]=\"unblockingId() !== item.id\"></i>\n                    </button>\n                  } @else {\n                    <button class=\"icon-button\" type=\"button\" title=\"Bloquear\" aria-label=\"Bloquear\" (click)=\"openBlock(item)\"><i class=\"pi pi-ban\"></i></button>\n                  }\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-history\" aria-hidden=\"true\"></i></span>\n      <strong>Sin intentos</strong>\n      <p>No hay registros que coincidan con los filtros.</p>\n    </div>\n  }\n</section>\n\n@if (selected(); as item) {\n  <app-security-audit-detail-dialog\n    [item]=\"item\"\n    (close)=\"closeDetail()\"\n    (block)=\"openBlock($event)\"\n    (unblock)=\"unblock($event); closeDetail()\"\n  />\n}\n\n@if (blockTarget(); as target) {\n  <app-security-audit-block-dialog\n    [target]=\"target\"\n    [saving]=\"savingBlock()\"\n    [error]=\"blockError()\"\n    (submitBlock)=\"submitBlock($event)\"\n    (close)=\"closeBlock()\"\n  />\n}\n\n@if (bulkOpen()) {\n  <app-security-audit-bulk-dialog\n    [count]=\"selectedCount()\"\n    [saving]=\"bulkSaving()\"\n    [error]=\"bulkError()\"\n    (submitBulk)=\"submitBulk($event)\"\n    (close)=\"closeBulk()\"\n  />\n}\n\n@if (purgeOpen()) {\n  <app-security-audit-purge-dialog\n    [mode]=\"purgeMode()\"\n    [count]=\"selectedCount()\"\n    [saving]=\"purgeSaving()\"\n    [error]=\"purgeError()\"\n    (confirm)=\"submitPurge($event)\"\n    (close)=\"closePurge()\"\n  />\n}\n\n\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.CheckboxControlValueAccessor, selector: "input[type=checkbox][formControlName],input[type=checkbox][formControl],input[type=checkbox][ngModel]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "component", type: SecurityAuditStatsComponent, selector: "app-security-audit-stats", inputs: ["summary"] }, { kind: "component", type: SecurityAuditDetailDialogComponent, selector: "app-security-audit-detail-dialog", inputs: ["item"], outputs: ["close", "block", "unblock"] }, { kind: "component", type: SecurityAuditBlockDialogComponent, selector: "app-security-audit-block-dialog", inputs: ["target", "saving", "error"], outputs: ["submitBlock", "close"] }, { kind: "component", type: SecurityAuditBulkDialogComponent, selector: "app-security-audit-bulk-dialog", inputs: ["count", "saving", "error"], outputs: ["submitBulk", "close"] }, { kind: "component", type: SecurityAuditPurgeDialogComponent, selector: "app-security-audit-purge-dialog", inputs: ["mode", "count", "saving", "error"], outputs: ["confirm", "close"] }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityAuditComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-audit", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        CommonModule,
                        FormsModule,
                        PaginationComponent,
                        SecurityAuditStatsComponent,
                        SecurityAuditDetailDialogComponent,
                        SecurityAuditBlockDialogComponent,
                        SecurityAuditBulkDialogComponent,
                        SecurityAuditPurgeDialogComponent,
                    ], template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">AUDITOR\u00CDA</p>\n    <h2>Intentos de acceso</h2>\n    <p>Registros e inicios de sesi\u00F3n: IP, pa\u00EDs, captcha, se\u00F1ales de bot y decisi\u00F3n.</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"exportCsv()\">\n      <i class=\"pi pi-download\" aria-hidden=\"true\"></i>\n      Exportar\n    </button>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openPurge('older')\" [disabled]=\"total() === 0\">\n      <i class=\"pi pi-calendar-times\" aria-hidden=\"true\"></i>\n      Purgar antiguos\n    </button>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openPurge('all')\" [disabled]=\"total() === 0\">\n      <i class=\"pi pi-trash\" aria-hidden=\"true\"></i>\n      Purgar todos\n    </button>\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\">\n      <i class=\"pi pi-refresh\" aria-hidden=\"true\"></i>\n      Actualizar\n    </button>\n  </div>\n</div>\n\n@if (stats(); as summary) {\n  <app-security-audit-stats [summary]=\"summary\" />\n}\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-history\" aria-hidden=\"true\"></i></span>\n      <strong>Registros</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar correo, IP o detalle\" aria-label=\"Buscar registros\" />\n      <select [(ngModel)]=\"eventType\" name=\"eventType\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo de evento\">\n        @for (event of eventOptions; track event.value) {\n          <option [value]=\"event.value\">{{ event.label }}</option>\n        }\n      </select>\n      <select [(ngModel)]=\"decision\" name=\"decision\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por decisi\u00F3n\">\n        <option value=\"\">Todas las decisiones</option>\n        <option value=\"allowed\">Permitidos</option>\n        <option value=\"rejected\">Rechazados</option>\n        <option value=\"blocked\">Bloqueados</option>\n      </select>\n      <select [(ngModel)]=\"reasonCode\" name=\"reasonCode\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por motivo\">\n        <option value=\"\">Todos los motivos</option>\n        @for (reason of reasonOptions; track reason.value) {\n          <option [value]=\"reason.value\">{{ reason.label }}</option>\n        }\n      </select>\n      <select [(ngModel)]=\"reviewStatus\" name=\"reviewStatus\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por revisi\u00F3n\">\n        <option value=\"\">Cualquier revisi\u00F3n</option>\n        <option value=\"pending\">Sin revisar</option>\n        <option value=\"reviewed\">Revisados</option>\n        <option value=\"dismissed\">Descartados</option>\n      </select>\n      <input [(ngModel)]=\"country\" name=\"country\" (keyup.enter)=\"applyFilters()\" maxlength=\"2\" placeholder=\"Pa\u00EDs (CO)\" aria-label=\"Filtrar por pa\u00EDs\" />\n      <input type=\"date\" [(ngModel)]=\"from\" name=\"from\" (change)=\"applyFilters()\" aria-label=\"Desde\" />\n      <input type=\"date\" [(ngModel)]=\"to\" name=\"to\" (change)=\"applyFilters()\" aria-label=\"Hasta\" />\n      <label class=\"security-inline-check\">\n        <input type=\"checkbox\" [(ngModel)]=\"onlySuspicious\" name=\"onlySuspicious\" (ngModelChange)=\"applyFilters()\" />\n        Solo sospechosos\n      </label>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\" aria-hidden=\"true\"></i> Buscar</button>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"clearFilters()\"><i class=\"pi pi-filter-slash\" aria-hidden=\"true\"></i> Limpiar</button>\n    </div>\n  </div>\n\n  @if (selectedCount() > 0) {\n    <div class=\"security-bulk-bar\">\n      <strong>{{ selectedCount() }} seleccionado{{ selectedCount() === 1 ? \"\" : \"s\" }}</strong>\n      <div class=\"security-table-actions\">\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reviewSelection('reviewed')\"><i class=\"pi pi-check\"></i> Marcar revisado</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"reviewSelection('dismissed')\"><i class=\"pi pi-eye-slash\"></i> Descartar</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"openBulk()\"><i class=\"pi pi-ban\"></i> Bloquear indicadores</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"openPurge('selected')\"><i class=\"pi pi-trash\"></i> Eliminar</button>\n      </div>\n    </div>\n  }\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\">\n      <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n      <span>Cargando auditor\u00EDa\u2026</span>\n    </div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\" aria-hidden=\"true\"></i></span>\n      <strong>No se pudo abrir la auditor\u00EDa</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"security-check-cell\">\n              <input type=\"checkbox\" [checked]=\"selectedCount() === items().length\" (change)=\"toggleAll()\" aria-label=\"Seleccionar todos\" />\n            </th>\n            <th scope=\"col\">FECHA</th>\n            <th scope=\"col\">EVENTO</th>\n            <th scope=\"col\">CORREO</th>\n            <th scope=\"col\">IP</th>\n            <th scope=\"col\">PA\u00CDS</th>\n            <th scope=\"col\">DECISI\u00D3N</th>\n            <th scope=\"col\">MOTIVO</th>\n            <th scope=\"col\">SE\u00D1ALES</th>\n            <th scope=\"col\">REVISI\u00D3N</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Seleccionar\" class=\"security-check-cell\">\n                <input type=\"checkbox\" [checked]=\"isSelected(item.id)\" (change)=\"toggleSelection(item.id)\" [attr.aria-label]=\"'Seleccionar intento ' + item.id\" />\n              </td>\n              <td data-label=\"Fecha\">{{ item.createdAt | date: \"d MMM yyyy, HH:mm\" : \"\" : \"es-CO\" }}</td>\n              <td data-label=\"Evento\"><span class=\"security-tag\">{{ eventLabel(item.eventType) }}</span></td>\n              <td data-label=\"Correo\">\n                <strong>{{ item.email || \"\u2014\" }}</strong>\n                @if (item.emailDomain) { <small class=\"table-subtext\">{{ item.emailDomain }}</small> }\n              </td>\n              <td data-label=\"IP\">{{ item.ip || \"\u2014\" }}</td>\n              <td data-label=\"Pa\u00EDs\">{{ item.country || \"\u2014\" }}@if (item.countrySource) { <small class=\"table-subtext\">{{ item.countrySource }}</small> }</td>\n              <td data-label=\"Decisi\u00F3n\">\n                <span class=\"security-tag\"\n                  [class.security-tag--allowed]=\"item.decision === 'allowed'\"\n                  [class.security-tag--rejected]=\"item.decision === 'rejected'\"\n                  [class.security-tag--blocked]=\"item.decision === 'blocked'\">\n                  {{ decisionLabels[item.decision] }}\n                </span>\n                @if (item.blocked) { <small class=\"table-subtext\">{{ item.blockNotes || \"Bloqueo administrativo\" }}</small> }\n              </td>\n              <td data-label=\"Motivo\">{{ reasonLabel(item.reasonCode, item.eventType) }}</td>\n              <td data-label=\"Se\u00F1ales\">\n                @if (item.signals.length) {\n                  <div class=\"security-signals\">\n                    @for (signal of item.signals; track signal) {\n                      <span class=\"security-tag security-tag--warning\">{{ signalLabel(signal) }}</span>\n                    }\n                  </div>\n                } @else {\n                  \u2014\n                }\n              </td>\n              <td data-label=\"Revisi\u00F3n\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.reviewStatus === 'reviewed'\" [class.security-tag--inactive]=\"item.reviewStatus === 'dismissed'\">\n                  {{ reviewLabels[item.reviewStatus] || \"Sin revisar\" }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" title=\"Ver detalle\" aria-label=\"Ver detalle\" (click)=\"openDetail(item)\"><i class=\"pi pi-eye\"></i></button>\n                  @if (item.blocked) {\n                    <button class=\"icon-button\" type=\"button\" title=\"Desbloquear\" aria-label=\"Desbloquear\" (click)=\"unblock(item)\" [disabled]=\"unblockingId() !== null\">\n                      <i class=\"pi\" [class.pi-spin]=\"unblockingId() === item.id\" [class.pi-spinner]=\"unblockingId() === item.id\" [class.pi-lock-open]=\"unblockingId() !== item.id\"></i>\n                    </button>\n                  } @else {\n                    <button class=\"icon-button\" type=\"button\" title=\"Bloquear\" aria-label=\"Bloquear\" (click)=\"openBlock(item)\"><i class=\"pi pi-ban\"></i></button>\n                  }\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-history\" aria-hidden=\"true\"></i></span>\n      <strong>Sin intentos</strong>\n      <p>No hay registros que coincidan con los filtros.</p>\n    </div>\n  }\n</section>\n\n@if (selected(); as item) {\n  <app-security-audit-detail-dialog\n    [item]=\"item\"\n    (close)=\"closeDetail()\"\n    (block)=\"openBlock($event)\"\n    (unblock)=\"unblock($event); closeDetail()\"\n  />\n}\n\n@if (blockTarget(); as target) {\n  <app-security-audit-block-dialog\n    [target]=\"target\"\n    [saving]=\"savingBlock()\"\n    [error]=\"blockError()\"\n    (submitBlock)=\"submitBlock($event)\"\n    (close)=\"closeBlock()\"\n  />\n}\n\n@if (bulkOpen()) {\n  <app-security-audit-bulk-dialog\n    [count]=\"selectedCount()\"\n    [saving]=\"bulkSaving()\"\n    [error]=\"bulkError()\"\n    (submitBulk)=\"submitBulk($event)\"\n    (close)=\"closeBulk()\"\n  />\n}\n\n@if (purgeOpen()) {\n  <app-security-audit-purge-dialog\n    [mode]=\"purgeMode()\"\n    [count]=\"selectedCount()\"\n    [saving]=\"purgeSaving()\"\n    [error]=\"purgeError()\"\n    (confirm)=\"submitPurge($event)\"\n    (close)=\"closePurge()\"\n  />\n}\n\n\n" }]
        }] });

/**
 * Diálogo reutilizable para cargar un JSON y confirmar la importación.
 * La lectura del archivo es local; cada pestaña valida y ejecuta sus llamadas.
 */
class SecurityJsonImportDialogComponent {
    title = input.required(...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    description = input("", ...(ngDevMode ? [{ debugName: "description" }] : /* istanbul ignore next */ []));
    example = input("", ...(ngDevMode ? [{ debugName: "example" }] : /* istanbul ignore next */ []));
    fields = input([], ...(ngDevMode ? [{ debugName: "fields" }] : /* istanbul ignore next */ []));
    preview = input(null, ...(ngDevMode ? [{ debugName: "preview" }] : /* istanbul ignore next */ []));
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    progress = input(null, ...(ngDevMode ? [{ debugName: "progress" }] : /* istanbul ignore next */ []));
    error = input("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    parsed = output();
    reset = output();
    confirm = output();
    close = output();
    fileName = signal("", ...(ngDevMode ? [{ debugName: "fileName" }] : /* istanbul ignore next */ []));
    fileError = signal("", ...(ngDevMode ? [{ debugName: "fileError" }] : /* istanbul ignore next */ []));
    copied = signal(false, ...(ngDevMode ? [{ debugName: "copied" }] : /* istanbul ignore next */ []));
    onFile(event) {
        const input = event.target;
        const file = input.files?.[0];
        this.fileError.set("");
        this.reset.emit();
        if (!file)
            return;
        this.fileName.set(file.name);
        if (file.size > 1024 * 1024) {
            this.fileError.set("El archivo supera 1 MB. Divide la lista en partes más pequeñas.");
            return;
        }
        file.text()
            .then((text) => {
            try {
                this.parsed.emit(JSON.parse(text));
            }
            catch {
                this.fileError.set("El archivo no contiene un JSON válido.");
            }
        })
            .catch(() => this.fileError.set("No se pudo leer el archivo."));
    }
    async copyExample() {
        try {
            await navigator.clipboard.writeText(this.example());
            this.copied.set(true);
        }
        catch {
            this.fileError.set("No se pudo copiar. Selecciona el texto del ejemplo manualmente.");
        }
    }
    submit() {
        if (this.saving() || !this.preview()?.valid)
            return;
        this.confirm.emit();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityJsonImportDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityJsonImportDialogComponent, isStandalone: true, selector: "app-security-json-import-dialog", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: true, transformFunction: null }, description: { classPropertyName: "description", publicName: "description", isSignal: true, isRequired: false, transformFunction: null }, example: { classPropertyName: "example", publicName: "example", isSignal: true, isRequired: false, transformFunction: null }, fields: { classPropertyName: "fields", publicName: "fields", isSignal: true, isRequired: false, transformFunction: null }, preview: { classPropertyName: "preview", publicName: "preview", isSignal: true, isRequired: false, transformFunction: null }, saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null }, progress: { classPropertyName: "progress", publicName: "progress", isSignal: true, isRequired: false, transformFunction: null }, error: { classPropertyName: "error", publicName: "error", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { parsed: "parsed", reset: "reset", confirm: "confirm", close: "close" }, ngImport: i0, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"json-import-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">IMPORTACI\u00D3N JSON</p>\n        <h2 id=\"json-import-title\">{{ title() }}</h2>\n        <p>{{ description() }}</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\" [disabled]=\"saving()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      @if (fileError()) { <p class=\"security-error\" role=\"alert\">{{ fileError() }}</p> }\n\n      <div class=\"security-import-drop\">\n        <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n        <div>\n          <strong>{{ fileName() || \"Selecciona un archivo .json\" }}</strong>\n          <small>Se procesa en el navegador; m\u00E1ximo 1 MB y 500 elementos.</small>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" (change)=\"onFile($event)\" [disabled]=\"saving()\" aria-label=\"Archivo JSON para importar\" />\n      </div>\n\n      <section class=\"security-import-format\" aria-labelledby=\"json-format-title\">\n        <div class=\"security-import-format__head\">\n          <div>\n            <strong id=\"json-format-title\">Formato del archivo</strong>\n            <small>Objeto con <code>items</code> obligatorio y <code>defaults</code> opcional. Cada elemento de <code>items</code> es un objeto; <code>defaults</code> aporta valores comunes y el elemento puede sobrescribirlos.</small>\n          </div>\n          <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"copyExample()\">\n            <i class=\"pi\" [class.pi-copy]=\"!copied()\" [class.pi-check]=\"copied()\"></i>\n            {{ copied() ? \"Copiado\" : \"Copiar ejemplo\" }}\n          </button>\n        </div>\n        <pre class=\"security-json\">{{ example() }}</pre>\n        @if (fields().length) {\n          <dl class=\"security-import-fields\">\n            @for (field of fields(); track field.name) {\n              <div>\n                <dt>\n                  <code>{{ field.name }}</code>\n                  @if (field.required) {\n                    <span class=\"security-tag security-tag--active\">obligatorio</span>\n                  }\n                </dt>\n                <dd>{{ field.detail }}</dd>\n              </div>\n            }\n          </dl>\n        }\n      </section>\n\n      @if (preview(); as summary) {\n        <div class=\"security-import-preview\">\n          <span class=\"security-tag security-tag--active\">{{ summary.valid }} v\u00E1lidos</span>\n          @if (summary.invalid) {\n            <span class=\"security-tag security-tag--rejected\">{{ summary.invalid }} con error</span>\n          }\n          @if (preview()?.sample?.length) {\n            <span class=\"security-import-sample\">{{ summary.sample.join(\" \u00B7 \") }}</span>\n          }\n        </div>\n        @if (summary.errors.length) {\n          <ul class=\"security-import-errors\" role=\"alert\">\n            @for (item of summary.errors; track item) {\n              <li>{{ item }}</li>\n            }\n          </ul>\n        }\n      }\n\n      @if (saving() && progress(); as state) {\n        <div class=\"security-import-progress\" role=\"status\">\n          <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n          <span>Importando {{ state.done }} de {{ state.total }}\u2026</span>\n          <progress [value]=\"state.done\" [max]=\"state.total\"></progress>\n        </div>\n      }\n\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving() || !preview()?.valid\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-upload]=\"!saving()\"></i>\n          {{ saving() ? \"Importando\u2026\" : \"Importar lote\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n", changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityJsonImportDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-json-import-dialog", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"security-dialog-backdrop\" (click)=\"close.emit()\">\n  <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"json-import-title\" (click)=\"$event.stopPropagation()\">\n    <header class=\"security-dialog__heading\">\n      <div>\n        <p class=\"eyebrow\">IMPORTACI\u00D3N JSON</p>\n        <h2 id=\"json-import-title\">{{ title() }}</h2>\n        <p>{{ description() }}</p>\n      </div>\n      <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"close.emit()\" [disabled]=\"saving()\"><i class=\"pi pi-times\"></i></button>\n    </header>\n\n    <div class=\"security-dialog__body\">\n      @if (error()) { <p class=\"security-error\" role=\"alert\">{{ error() }}</p> }\n      @if (fileError()) { <p class=\"security-error\" role=\"alert\">{{ fileError() }}</p> }\n\n      <div class=\"security-import-drop\">\n        <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n        <div>\n          <strong>{{ fileName() || \"Selecciona un archivo .json\" }}</strong>\n          <small>Se procesa en el navegador; m\u00E1ximo 1 MB y 500 elementos.</small>\n        </div>\n        <input type=\"file\" accept=\".json,application/json\" (change)=\"onFile($event)\" [disabled]=\"saving()\" aria-label=\"Archivo JSON para importar\" />\n      </div>\n\n      <section class=\"security-import-format\" aria-labelledby=\"json-format-title\">\n        <div class=\"security-import-format__head\">\n          <div>\n            <strong id=\"json-format-title\">Formato del archivo</strong>\n            <small>Objeto con <code>items</code> obligatorio y <code>defaults</code> opcional. Cada elemento de <code>items</code> es un objeto; <code>defaults</code> aporta valores comunes y el elemento puede sobrescribirlos.</small>\n          </div>\n          <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"copyExample()\">\n            <i class=\"pi\" [class.pi-copy]=\"!copied()\" [class.pi-check]=\"copied()\"></i>\n            {{ copied() ? \"Copiado\" : \"Copiar ejemplo\" }}\n          </button>\n        </div>\n        <pre class=\"security-json\">{{ example() }}</pre>\n        @if (fields().length) {\n          <dl class=\"security-import-fields\">\n            @for (field of fields(); track field.name) {\n              <div>\n                <dt>\n                  <code>{{ field.name }}</code>\n                  @if (field.required) {\n                    <span class=\"security-tag security-tag--active\">obligatorio</span>\n                  }\n                </dt>\n                <dd>{{ field.detail }}</dd>\n              </div>\n            }\n          </dl>\n        }\n      </section>\n\n      @if (preview(); as summary) {\n        <div class=\"security-import-preview\">\n          <span class=\"security-tag security-tag--active\">{{ summary.valid }} v\u00E1lidos</span>\n          @if (summary.invalid) {\n            <span class=\"security-tag security-tag--rejected\">{{ summary.invalid }} con error</span>\n          }\n          @if (preview()?.sample?.length) {\n            <span class=\"security-import-sample\">{{ summary.sample.join(\" \u00B7 \") }}</span>\n          }\n        </div>\n        @if (summary.errors.length) {\n          <ul class=\"security-import-errors\" role=\"alert\">\n            @for (item of summary.errors; track item) {\n              <li>{{ item }}</li>\n            }\n          </ul>\n        }\n      }\n\n      @if (saving() && progress(); as state) {\n        <div class=\"security-import-progress\" role=\"status\">\n          <i class=\"pi pi-spin pi-spinner\" aria-hidden=\"true\"></i>\n          <span>Importando {{ state.done }} de {{ state.total }}\u2026</span>\n          <progress [value]=\"state.done\" [max]=\"state.total\"></progress>\n        </div>\n      }\n\n      <div class=\"security-dialog__actions\">\n        <button class=\"button button-secondary\" type=\"button\" (click)=\"close.emit()\" [disabled]=\"saving()\">Cancelar</button>\n        <button class=\"button button-primary\" type=\"button\" (click)=\"submit()\" [disabled]=\"saving() || !preview()?.valid\">\n          <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-upload]=\"!saving()\"></i>\n          {{ saving() ? \"Importando\u2026\" : \"Importar lote\" }}\n        </button>\n      </div>\n    </div>\n  </section>\n</div>\n" }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: true }] }], description: [{ type: i0.Input, args: [{ isSignal: true, alias: "description", required: false }] }], example: [{ type: i0.Input, args: [{ isSignal: true, alias: "example", required: false }] }], fields: [{ type: i0.Input, args: [{ isSignal: true, alias: "fields", required: false }] }], preview: [{ type: i0.Input, args: [{ isSignal: true, alias: "preview", required: false }] }], saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], progress: [{ type: i0.Input, args: [{ isSignal: true, alias: "progress", required: false }] }], error: [{ type: i0.Input, args: [{ isSignal: true, alias: "error", required: false }] }], parsed: [{ type: i0.Output, args: ["parsed"] }], reset: [{ type: i0.Output, args: ["reset"] }], confirm: [{ type: i0.Output, args: ["confirm"] }], close: [{ type: i0.Output, args: ["close"] }] } });

/** Utilidades compartidas por la importación JSON del panel de seguridad. */
const JSON_IMPORT_MAX_ITEMS = 500;
function isRecord(value) {
    return typeof value === "object" && value !== null && !Array.isArray(value);
}
/**
 * Formato único: `{ defaults?, items: [...] }`.
 *
 * Cada elemento de `items` es un objeto (`{ "value": "..." }` o
 * `{ "code": "..." }` según la lista); `defaults` aporta valores comunes y cada
 * elemento puede sobrescribirlos. No se aceptan arreglos raíz ni texto suelto.
 */
function readImportPayload(payload) {
    if (!isRecord(payload)) {
        throw new Error('El JSON debe ser un objeto con la clave "items".');
    }
    const items = payload["items"];
    if (!Array.isArray(items)) {
        throw new Error('El JSON debe incluir un arreglo en "items".');
    }
    if (items.length > JSON_IMPORT_MAX_ITEMS) {
        throw new Error(`El archivo supera el máximo de ${JSON_IMPORT_MAX_ITEMS} elementos.`);
    }
    if (items.some((item) => !isRecord(item))) {
        throw new Error('Cada elemento de "items" debe ser un objeto; no se aceptan textos sueltos.');
    }
    const defaults = isRecord(payload["defaults"]) ? payload["defaults"] : {};
    return { defaults, items: items };
}
/** Texto recortado; evita enviar undefined o "null" al backend. */
function importText(value) {
    if (value === undefined || value === null)
        return "";
    return String(value).trim();
}
function buildImportPreview(values, errors) {
    return {
        valid: values.length,
        invalid: errors.length,
        errors: errors.slice(0, 8),
        sample: values.slice(0, 4),
    };
}
/**
 * Ejecuta las creaciones con concurrencia acotada. No aborta el lote cuando un
 * elemento falla: devuelve los errores para que el panel los muestre.
 */
async function runImportBatch(items, concurrency, worker, onProgress) {
    const failures = [];
    let cursor = 0;
    let done = 0;
    const run = async () => {
        while (true) {
            const index = cursor;
            cursor += 1;
            if (index >= items.length)
                return;
            try {
                await worker(items[index]);
            }
            catch (error) {
                failures.push(`${index + 1}. ${errorMessage(error)}`);
            }
            done += 1;
            onProgress(done, items.length);
        }
    };
    const runners = Array.from({ length: Math.max(1, Math.min(concurrency, items.length)) }, () => run());
    await Promise.all(runners);
    return failures;
}
function errorMessage(error) {
    if (isRecord(error) && isRecord(error["error"]) && typeof error["error"]["message"] === "string") {
        return error["error"]["message"];
    }
    if (error instanceof Error && error.message)
        return error.message;
    return "Error desconocido";
}

class SecurityCountriesComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    service = inject(PlatformSecurityService);
    notifications = inject(NotificationService);
    items = signal([], ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    status = "";
    catalog = signal([], ...(ngDevMode ? [{ debugName: "catalog" }] : /* istanbul ignore next */ []));
    selectedIds = signal([], ...(ngDevMode ? [{ debugName: "selectedIds" }] : /* istanbul ignore next */ []));
    selectedCount = computed(() => this.selectedIds().length, ...(ngDevMode ? [{ debugName: "selectedCount" }] : /* istanbul ignore next */ []));
    dialogTitle = computed(() => {
        const rule = this.editing();
        return rule ? `${rule.code} · ${rule.name || "País"}` : "Agregar país";
    }, ...(ngDevMode ? [{ debugName: "dialogTitle" }] : /* istanbul ignore next */ []));
    dialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "dialogOpen" }] : /* istanbul ignore next */ []));
    editing = signal(null, ...(ngDevMode ? [{ debugName: "editing" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    dialogError = signal("", ...(ngDevMode ? [{ debugName: "dialogError" }] : /* istanbul ignore next */ []));
    form = this.emptyForm();
    importExample = `{
  "defaults": { "status": "active" },
  "items": [
    { "code": "CO" },
    { "code": "MX", "notes": "Convenio regional" }
  ]
}`;
    importFields = [
        { name: "items", required: true, detail: "Lista de objetos. Cada elemento debe incluir code." },
        { name: "code", required: true, detail: "Código ISO 3166-1 de 2 letras (CO, MX, US…). Obligatorio en cada elemento." },
        { name: "status", detail: "active (permitido) o inactive. Si se omite, se usa active." },
        { name: "notes", detail: "Texto libre hasta 300 caracteres (opcional)." },
    ];
    importOpen = signal(false, ...(ngDevMode ? [{ debugName: "importOpen" }] : /* istanbul ignore next */ []));
    importSaving = signal(false, ...(ngDevMode ? [{ debugName: "importSaving" }] : /* istanbul ignore next */ []));
    importError = signal("", ...(ngDevMode ? [{ debugName: "importError" }] : /* istanbul ignore next */ []));
    importPreview = signal(null, ...(ngDevMode ? [{ debugName: "importPreview" }] : /* istanbul ignore next */ []));
    importProgress = signal(null, ...(ngDevMode ? [{ debugName: "importProgress" }] : /* istanbul ignore next */ []));
    importItems = signal([], ...(ngDevMode ? [{ debugName: "importItems" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
        this.loadCatalog();
    }
    load() {
        this.loading.set(true);
        this.error.set("");
        this.service.listCountries({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
            status: this.status || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.items.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.selectedIds.set([]);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.error.set(error?.error?.message || "No se pudieron cargar los países.");
            },
        });
    }
    loadCatalog() {
        this.service.countryCatalog().subscribe({
            next: (response) => this.catalog.set(response.data ?? []),
            error: () => this.catalog.set([]),
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    isSelected(id) {
        return this.selectedIds().includes(id);
    }
    toggleSelection(id) {
        this.selectedIds.update((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
    }
    toggleAll() {
        const ids = this.items().map((item) => item.id);
        this.selectedIds.set(this.selectedIds().length === ids.length ? [] : ids);
    }
    openCreate() {
        this.editing.set(null);
        this.form = this.emptyForm();
        this.dialogError.set("");
        this.dialogOpen.set(true);
    }
    openEdit(item) {
        this.editing.set(item);
        this.form = {
            mode: "single",
            code: item.code,
            codes: "",
            status: item.status,
            notes: item.notes ?? "",
        };
        this.dialogError.set("");
        this.dialogOpen.set(true);
    }
    closeDialog() {
        if (this.saving())
            return;
        this.dialogOpen.set(false);
    }
    openImport() {
        this.importOpen.set(true);
        this.importSaving.set(false);
        this.importError.set("");
        this.importPreview.set(null);
        this.importProgress.set(null);
        this.importItems.set([]);
    }
    closeImport() {
        if (this.importSaving())
            return;
        this.importOpen.set(false);
    }
    clearImportPreview() {
        this.importItems.set([]);
        this.importPreview.set(null);
        this.importError.set("");
        this.importProgress.set(null);
    }
    onImportParsed(payload) {
        const result = this.prepareImport(payload);
        this.importItems.set(result.items);
        this.importPreview.set(buildImportPreview(result.values, result.errors));
    }
    async confirmImport() {
        const items = this.importItems();
        if (!items.length)
            return;
        this.importSaving.set(true);
        this.importError.set("");
        this.importProgress.set({ done: 0, total: items.length });
        const groups = new Map();
        for (const item of items) {
            const key = [item.status, item.notes].join("|");
            const group = groups.get(key) ?? {
                codes: [],
                status: item.status,
                notes: item.notes,
            };
            group.codes.push(item.code);
            groups.set(key, group);
        }
        let created = 0;
        let updated = 0;
        const failures = [];
        let done = 0;
        for (const group of groups.values()) {
            try {
                const response = await firstValueFrom(this.service.createCountries(group));
                created += response.data.created;
                updated += response.data.updated;
            }
            catch (error) {
                failures.push(`${group.codes.join(", ")}: ${errorMessage(error)}`);
            }
            done += group.codes.length;
            this.importProgress.set({ done, total: items.length });
        }
        this.importSaving.set(false);
        this.load();
        this.loadCatalog();
        if (failures.length) {
            this.importError.set(`${failures.length} grupos no se importaron. ${failures.slice(0, 3).join(" | ")}`);
            this.notifications.error("Importación parcial", `${created} nuevos · ${updated} actualizados.`);
            return;
        }
        this.importOpen.set(false);
        this.notifications.success("Importación completada", `${created} nuevos · ${updated} actualizados.`);
    }
    prepareImport(payload) {
        let root;
        try {
            root = readImportPayload(payload);
        }
        catch (error) {
            return { items: [], values: [], errors: [errorMessage(error)] };
        }
        const items = [];
        const values = [];
        const errors = [];
        root.items.forEach((item, index) => {
            try {
                const data = { ...root.defaults, ...item };
                const code = importText(data["code"]).toUpperCase();
                if (!/^[A-Z]{2}$/.test(code))
                    throw new Error("código ISO inválido (2 letras)");
                const statusRaw = importText(data["status"]).toLowerCase();
                const status = statusRaw === "inactive" ? "inactive" : "active";
                const notes = importText(data["notes"]).slice(0, 300);
                items.push({ code, status, notes });
                values.push(`${code} · ${status === "active" ? "permitido" : "inactivo"}`);
            }
            catch (error) {
                errors.push(`${index + 1}. ${errorMessage(error)}`);
            }
        });
        return { items, values, errors };
    }
    save() {
        this.saving.set(true);
        this.dialogError.set("");
        const current = this.editing();
        if (current) {
            this.service.updateCountry(current.id, {
                status: this.form.status,
                notes: this.form.notes.trim(),
            }).subscribe({
                next: () => {
                    this.saving.set(false);
                    this.dialogOpen.set(false);
                    this.notifications.success("País actualizado", current.code);
                    this.load();
                    this.loadCatalog();
                },
                error: (error) => {
                    this.saving.set(false);
                    this.dialogError.set(error?.error?.message || "No se pudo actualizar el país.");
                },
            });
            return;
        }
        const codes = this.form.mode === "bulk"
            ? this.form.codes.split(/[\s,;]+/).map((code) => code.trim()).filter(Boolean)
            : [this.form.code.trim()].filter(Boolean);
        if (!codes.length) {
            this.saving.set(false);
            this.dialogError.set("Escribe al menos un código de país (ISO de 2 letras).");
            return;
        }
        this.service.createCountries({
            codes,
            status: this.form.status,
            notes: this.form.notes.trim() || undefined,
        }).subscribe({
            next: (response) => {
                this.saving.set(false);
                this.dialogOpen.set(false);
                const result = response.data;
                this.notifications.success("Países permitidos guardados", `${result.created} nuevos · ${result.updated} actualizados`);
                this.load();
                this.loadCatalog();
            },
            error: (error) => {
                this.saving.set(false);
                this.dialogError.set(error?.error?.message || "No se pudieron guardar los países.");
            },
        });
    }
    runBulk(operation) {
        const ids = this.selectedIds();
        if (!ids.length)
            return;
        this.service.bulkCountries(ids, operation).subscribe({
            next: (response) => {
                this.notifications.success("Países actualizados", `${response.data.modifiedCount} modificados.`);
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo aplicar el cambio", error?.error?.message || "Intenta nuevamente."),
        });
    }
    toggleStatus(item) {
        const status = item.status === "active" ? "inactive" : "active";
        this.service.updateCountry(item.id, { status }).subscribe({
            next: () => {
                this.notifications.success("Estado actualizado", status === "active" ? "El país vuelve a estar permitido." : "El país quedó fuera de la lista.");
                this.load();
                this.loadCatalog();
            },
            error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    remove(item) {
        this.service.deleteCountry(item.id).subscribe({
            next: () => {
                this.notifications.success("País quitado de la lista", item.code);
                this.load();
                this.loadCatalog();
            },
            error: (error) => this.notifications.error("No se pudo quitar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    emptyForm() {
        return {
            mode: "single",
            code: "",
            codes: "",
            status: "active",
            notes: "",
        };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityCountriesComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityCountriesComponent, isStandalone: true, selector: "app-security-countries", ngImport: i0, template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">LISTA BLANCA</p>\n    <h2>Pa\u00EDses permitidos</h2>\n    <p>Solo los pa\u00EDses de esta lista pueden registrarse. Lo que no est\u00E1 aqu\u00ED se rechaza.</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openImport()\">\n      <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n      Importar JSON\n    </button>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n      Permitir pa\u00EDs\n    </button>\n  </div>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-globe\" aria-hidden=\"true\"></i></span>\n      <strong>Pa\u00EDses permitidos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"countrySearch\" (keyup.enter)=\"applyFilters()\" maxlength=\"40\" placeholder=\"Buscar c\u00F3digo o nombre\" aria-label=\"Buscar pa\u00EDses\" />\n      <select [(ngModel)]=\"status\" name=\"countryStatus\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (selectedCount() > 0) {\n    <div class=\"security-bulk-bar\">\n      <strong>{{ selectedCount() }} seleccionado{{ selectedCount() === 1 ? \"\" : \"s\" }}</strong>\n      <div class=\"security-table-actions\">\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"runBulk('enable')\"><i class=\"pi pi-play\"></i> Activar</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"runBulk('disable')\"><i class=\"pi pi-pause\"></i> Desactivar</button>\n      </div>\n    </div>\n  }\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando pa\u00EDses\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar los pa\u00EDses</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"security-check-cell\">\n              <input type=\"checkbox\" [checked]=\"selectedCount() === items().length\" (change)=\"toggleAll()\" aria-label=\"Seleccionar todos\" />\n            </th>\n            <th scope=\"col\">C\u00D3DIGO</th>\n            <th scope=\"col\">PA\u00CDS</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">NOTAS</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Seleccionar\" class=\"security-check-cell\">\n                <input type=\"checkbox\" [checked]=\"isSelected(item.id)\" (change)=\"toggleSelection(item.id)\" [attr.aria-label]=\"'Seleccionar ' + item.code\" />\n              </td>\n              <td data-label=\"C\u00F3digo\"><strong>{{ item.code }}</strong></td>\n              <td data-label=\"Pa\u00EDs\">{{ item.name || \"\u2014\" }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Permitido\" : \"Inactivo\" }}\n                </span>\n              </td>\n              <td data-label=\"Notas\">{{ item.notes || \"\u2014\" }}</td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" title=\"Editar\" aria-label=\"Editar\" (click)=\"openEdit(item)\"><i class=\"pi pi-pencil\"></i></button>\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Inactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Inactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Quitar de la lista\" aria-label=\"Quitar de la lista\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-globe\"></i></span>\n      <strong>Sin pa\u00EDses permitidos</strong>\n      <p>Agrega al menos un pa\u00EDs. Al primer arranque la lista se siembra con Colombia (CO).</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"country-dialog-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">{{ editing() ? \"EDITAR PA\u00CDS\" : \"NUEVO PA\u00CDS\" }}</p>\n          <h2 id=\"country-dialog-title\">{{ dialogTitle() }}</h2>\n          <p>Los cambios aplican al siguiente intento de acceso; no afectan cuentas existentes.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          @if (!editing()) {\n            <label class=\"security-field\">\n              <span>C\u00F3mo agregar</span>\n              <select [(ngModel)]=\"form.mode\" name=\"countryMode\">\n                <option value=\"single\">Un pa\u00EDs</option>\n                <option value=\"bulk\">Varios (pegar lista)</option>\n              </select>\n            </label>\n            @if (form.mode === \"single\") {\n              <label class=\"security-field security-field--wide\">\n                <span>C\u00F3digo ISO (2 letras) <b>*</b></span>\n                <input [(ngModel)]=\"form.code\" name=\"countryCode\" list=\"country-catalog\" maxlength=\"2\" placeholder=\"CO\" autocomplete=\"off\" />\n                <datalist id=\"country-catalog\">\n                  @for (item of catalog(); track item.code) {\n                    <option [value]=\"item.code\">{{ item.name }}{{ item.configured ? \" \u00B7 ya configurado\" : \"\" }}</option>\n                  }\n                </datalist>\n                <small>Cat\u00E1logo ISO 3166-1. Escribe el c\u00F3digo si no aparece en la lista.</small>\n              </label>\n            } @else {\n              <label class=\"security-field security-field--wide\">\n                <span>C\u00F3digos separados por coma o espacio <b>*</b></span>\n                <textarea [(ngModel)]=\"form.codes\" name=\"countryCodes\" maxlength=\"2000\" placeholder=\"CO, US, MX\"></textarea>\n                <small>Se ignoran los c\u00F3digos repetidos o inexistentes. Los pa\u00EDses ya permitidos se actualizan.</small>\n              </label>\n            }\n          }\n          <label class=\"security-field\">\n            <span>Estado <b>*</b></span>\n            <select [(ngModel)]=\"form.status\" name=\"countryFormStatus\">\n              <option value=\"active\">Permitido</option>\n              <option value=\"inactive\">Inactivo</option>\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"countryNotes\" maxlength=\"300\" placeholder=\"Motivo o contexto (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-check]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Guardar\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n\n@if (importOpen()) {\n  <app-security-json-import-dialog\n    title=\"Importar pa\u00EDses\"\n    description=\"Carga un JSON con los pa\u00EDses que quieres permitir.\"\n    [example]=\"importExample\"\n    [fields]=\"importFields\"\n    [preview]=\"importPreview()\"\n    [saving]=\"importSaving()\"\n    [progress]=\"importProgress()\"\n    [error]=\"importError()\"\n    (reset)=\"clearImportPreview()\"\n    (parsed)=\"onImportParsed($event)\"\n    (confirm)=\"confirmImport()\"\n    (close)=\"closeImport()\"\n  />\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "component", type: SecurityJsonImportDialogComponent, selector: "app-security-json-import-dialog", inputs: ["title", "description", "example", "fields", "preview", "saving", "progress", "error"], outputs: ["parsed", "reset", "confirm", "close"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityCountriesComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-countries", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, PaginationComponent, SecurityJsonImportDialogComponent], template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">LISTA BLANCA</p>\n    <h2>Pa\u00EDses permitidos</h2>\n    <p>Solo los pa\u00EDses de esta lista pueden registrarse. Lo que no est\u00E1 aqu\u00ED se rechaza.</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openImport()\">\n      <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n      Importar JSON\n    </button>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n      Permitir pa\u00EDs\n    </button>\n  </div>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-globe\" aria-hidden=\"true\"></i></span>\n      <strong>Pa\u00EDses permitidos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"countrySearch\" (keyup.enter)=\"applyFilters()\" maxlength=\"40\" placeholder=\"Buscar c\u00F3digo o nombre\" aria-label=\"Buscar pa\u00EDses\" />\n      <select [(ngModel)]=\"status\" name=\"countryStatus\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (selectedCount() > 0) {\n    <div class=\"security-bulk-bar\">\n      <strong>{{ selectedCount() }} seleccionado{{ selectedCount() === 1 ? \"\" : \"s\" }}</strong>\n      <div class=\"security-table-actions\">\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"runBulk('enable')\"><i class=\"pi pi-play\"></i> Activar</button>\n        <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"runBulk('disable')\"><i class=\"pi pi-pause\"></i> Desactivar</button>\n      </div>\n    </div>\n  }\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando pa\u00EDses\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar los pa\u00EDses</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\" class=\"security-check-cell\">\n              <input type=\"checkbox\" [checked]=\"selectedCount() === items().length\" (change)=\"toggleAll()\" aria-label=\"Seleccionar todos\" />\n            </th>\n            <th scope=\"col\">C\u00D3DIGO</th>\n            <th scope=\"col\">PA\u00CDS</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">NOTAS</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Seleccionar\" class=\"security-check-cell\">\n                <input type=\"checkbox\" [checked]=\"isSelected(item.id)\" (change)=\"toggleSelection(item.id)\" [attr.aria-label]=\"'Seleccionar ' + item.code\" />\n              </td>\n              <td data-label=\"C\u00F3digo\"><strong>{{ item.code }}</strong></td>\n              <td data-label=\"Pa\u00EDs\">{{ item.name || \"\u2014\" }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Permitido\" : \"Inactivo\" }}\n                </span>\n              </td>\n              <td data-label=\"Notas\">{{ item.notes || \"\u2014\" }}</td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" title=\"Editar\" aria-label=\"Editar\" (click)=\"openEdit(item)\"><i class=\"pi pi-pencil\"></i></button>\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Inactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Inactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Quitar de la lista\" aria-label=\"Quitar de la lista\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-globe\"></i></span>\n      <strong>Sin pa\u00EDses permitidos</strong>\n      <p>Agrega al menos un pa\u00EDs. Al primer arranque la lista se siembra con Colombia (CO).</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"country-dialog-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">{{ editing() ? \"EDITAR PA\u00CDS\" : \"NUEVO PA\u00CDS\" }}</p>\n          <h2 id=\"country-dialog-title\">{{ dialogTitle() }}</h2>\n          <p>Los cambios aplican al siguiente intento de acceso; no afectan cuentas existentes.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          @if (!editing()) {\n            <label class=\"security-field\">\n              <span>C\u00F3mo agregar</span>\n              <select [(ngModel)]=\"form.mode\" name=\"countryMode\">\n                <option value=\"single\">Un pa\u00EDs</option>\n                <option value=\"bulk\">Varios (pegar lista)</option>\n              </select>\n            </label>\n            @if (form.mode === \"single\") {\n              <label class=\"security-field security-field--wide\">\n                <span>C\u00F3digo ISO (2 letras) <b>*</b></span>\n                <input [(ngModel)]=\"form.code\" name=\"countryCode\" list=\"country-catalog\" maxlength=\"2\" placeholder=\"CO\" autocomplete=\"off\" />\n                <datalist id=\"country-catalog\">\n                  @for (item of catalog(); track item.code) {\n                    <option [value]=\"item.code\">{{ item.name }}{{ item.configured ? \" \u00B7 ya configurado\" : \"\" }}</option>\n                  }\n                </datalist>\n                <small>Cat\u00E1logo ISO 3166-1. Escribe el c\u00F3digo si no aparece en la lista.</small>\n              </label>\n            } @else {\n              <label class=\"security-field security-field--wide\">\n                <span>C\u00F3digos separados por coma o espacio <b>*</b></span>\n                <textarea [(ngModel)]=\"form.codes\" name=\"countryCodes\" maxlength=\"2000\" placeholder=\"CO, US, MX\"></textarea>\n                <small>Se ignoran los c\u00F3digos repetidos o inexistentes. Los pa\u00EDses ya permitidos se actualizan.</small>\n              </label>\n            }\n          }\n          <label class=\"security-field\">\n            <span>Estado <b>*</b></span>\n            <select [(ngModel)]=\"form.status\" name=\"countryFormStatus\">\n              <option value=\"active\">Permitido</option>\n              <option value=\"inactive\">Inactivo</option>\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"countryNotes\" maxlength=\"300\" placeholder=\"Motivo o contexto (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-check]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Guardar\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n\n@if (importOpen()) {\n  <app-security-json-import-dialog\n    title=\"Importar pa\u00EDses\"\n    description=\"Carga un JSON con los pa\u00EDses que quieres permitir.\"\n    [example]=\"importExample\"\n    [fields]=\"importFields\"\n    [preview]=\"importPreview()\"\n    [saving]=\"importSaving()\"\n    [progress]=\"importProgress()\"\n    [error]=\"importError()\"\n    (reset)=\"clearImportPreview()\"\n    (parsed)=\"onImportParsed($event)\"\n    (confirm)=\"confirmImport()\"\n    (close)=\"closeImport()\"\n  />\n}\n" }]
        }] });

class SecurityBlockedEmailsComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    blockReasons = BLOCK_REASONS;
    service = inject(PlatformSecurityService);
    notifications = inject(NotificationService);
    items = signal([], ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    kind = "";
    status = "";
    dialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "dialogOpen" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    dialogError = signal("", ...(ngDevMode ? [{ debugName: "dialogError" }] : /* istanbul ignore next */ []));
    form = this.emptyForm();
    importExample = `{
  "defaults": { "reason": "import" },
  "items": [
    { "value": "bot@ejemplo.com" },
    { "value": "correo-temporal.com", "kind": "domain" }
  ]
}`;
    importFields = [
        { name: "items", required: true, detail: "Lista de objetos. Cada elemento debe incluir value." },
        { name: "value", required: true, detail: "Correo o dominio a bloquear. Obligatorio en cada elemento." },
        { name: "kind", detail: "email o domain. Opcional: con @ se deduce email y sin @ se deduce domain." },
        { name: "reason", detail: "manual (por defecto), abuse, bot, fraud, disposable o import." },
        { name: "notes", detail: "Texto libre hasta 500 caracteres (opcional)." },
    ];
    importOpen = signal(false, ...(ngDevMode ? [{ debugName: "importOpen" }] : /* istanbul ignore next */ []));
    importSaving = signal(false, ...(ngDevMode ? [{ debugName: "importSaving" }] : /* istanbul ignore next */ []));
    importError = signal("", ...(ngDevMode ? [{ debugName: "importError" }] : /* istanbul ignore next */ []));
    importPreview = signal(null, ...(ngDevMode ? [{ debugName: "importPreview" }] : /* istanbul ignore next */ []));
    importProgress = signal(null, ...(ngDevMode ? [{ debugName: "importProgress" }] : /* istanbul ignore next */ []));
    importItems = signal([], ...(ngDevMode ? [{ debugName: "importItems" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.error.set("");
        this.service.listBlockedEmails({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
            kind: this.kind || undefined,
            status: this.status || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.items.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.error.set(error?.error?.message || "No se pudieron cargar los correos bloqueados.");
            },
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    openCreate() {
        this.form = this.emptyForm();
        this.dialogError.set("");
        this.dialogOpen.set(true);
    }
    closeDialog() {
        if (this.saving())
            return;
        this.dialogOpen.set(false);
    }
    openImport() {
        this.importOpen.set(true);
        this.importSaving.set(false);
        this.importError.set("");
        this.importPreview.set(null);
        this.importProgress.set(null);
        this.importItems.set([]);
    }
    closeImport() {
        if (this.importSaving())
            return;
        this.importOpen.set(false);
    }
    clearImportPreview() {
        this.importItems.set([]);
        this.importPreview.set(null);
        this.importError.set("");
        this.importProgress.set(null);
    }
    onImportParsed(payload) {
        const result = this.prepareImport(payload);
        this.importItems.set(result.items);
        this.importPreview.set(buildImportPreview(result.values, result.errors));
    }
    async confirmImport() {
        const items = this.importItems();
        if (!items.length)
            return;
        this.importSaving.set(true);
        this.importError.set("");
        this.importProgress.set({ done: 0, total: items.length });
        const failures = await runImportBatch(items, 4, (item) => firstValueFrom(this.service.createBlockedEmail(item)), (done, total) => this.importProgress.set({ done, total }));
        this.importSaving.set(false);
        this.applyFilters();
        if (failures.length) {
            this.importError.set(`${failures.length} no se importaron. ${failures.slice(0, 3).join(" | ")}`);
            this.notifications.error("Importación parcial", `${items.length - failures.length} bloqueos creados.`);
            return;
        }
        this.importOpen.set(false);
        this.notifications.success("Importación completada", `${items.length} bloqueos creados.`);
    }
    prepareImport(payload) {
        let root;
        try {
            root = readImportPayload(payload);
        }
        catch (error) {
            return { items: [], values: [], errors: [errorMessage(error)] };
        }
        const items = [];
        const values = [];
        const errors = [];
        root.items.forEach((item, index) => {
            try {
                const data = { ...root.defaults, ...item };
                const value = importText(data["value"]);
                if (!value)
                    throw new Error("valor vacío");
                const kindRaw = importText(data["kind"]).toLowerCase();
                const kind = kindRaw === "email" || kindRaw === "domain"
                    ? kindRaw
                    : value.includes("@") ? "email" : "domain";
                const notes = importText(data["notes"]).slice(0, 500);
                items.push({
                    value,
                    kind,
                    reason: importText(data["reason"]) || "manual",
                    ...(notes ? { notes } : {}),
                });
                values.push(value);
            }
            catch (error) {
                errors.push(`${index + 1}. ${errorMessage(error)}`);
            }
        });
        return { items, values, errors };
    }
    save() {
        if (!this.form.value.trim()) {
            this.dialogError.set("El correo o dominio es obligatorio.");
            return;
        }
        this.saving.set(true);
        this.dialogError.set("");
        this.service.createBlockedEmail({
            value: this.form.value.trim(),
            kind: this.form.kind,
            reason: this.form.reason,
            notes: this.form.notes.trim() || undefined,
        }).subscribe({
            next: () => {
                this.saving.set(false);
                this.dialogOpen.set(false);
                this.notifications.success("Bloqueo creado", "El correo o dominio ya no podrá registrarse.");
                this.applyFilters();
            },
            error: (error) => {
                this.saving.set(false);
                this.dialogError.set(error?.error?.message || "No se pudo crear el bloqueo.");
            },
        });
    }
    toggleStatus(item) {
        const status = item.status === "active" ? "inactive" : "active";
        this.service.updateBlockedEmail(item.id, { status }).subscribe({
            next: () => {
                this.notifications.success("Estado actualizado", status === "active" ? "El bloqueo vuelve a estar activo." : "El bloqueo quedó inactivo.");
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    remove(item) {
        this.service.deleteBlockedEmail(item.id).subscribe({
            next: () => {
                this.notifications.success("Bloqueo eliminado", item.value);
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo eliminar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    emptyForm() {
        return {
            kind: "domain",
            value: "",
            reason: "manual",
            notes: "",
        };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityBlockedEmailsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityBlockedEmailsComponent, isStandalone: true, selector: "app-security-blocked-emails", ngImport: i0, template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">LISTA NEGRA</p>\n    <h2>Correos y dominios</h2>\n    <p>Bloquea correos exactos o dominios completos (temporales, abuso o fraude).</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openImport()\">\n      <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n      Importar JSON\n    </button>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n      Agregar bloqueo\n    </button>\n  </div>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-envelope\" aria-hidden=\"true\"></i></span>\n      <strong>Bloqueos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar correo o dominio\" aria-label=\"Buscar bloqueos\" />\n      <select [(ngModel)]=\"kind\" name=\"kind\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"email\">Correo exacto</option>\n        <option value=\"domain\">Dominio</option>\n      </select>\n      <select [(ngModel)]=\"status\" name=\"status\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando bloqueos\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar los bloqueos</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">VALOR</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">MOTIVO</th>\n            <th scope=\"col\">ORIGEN</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Valor\"><strong>{{ item.value }}</strong>@if (item.notes) { <small class=\"table-subtext\">{{ item.notes }}</small> }</td>\n              <td data-label=\"Tipo\">{{ item.kind === \"email\" ? \"Correo\" : \"Dominio\" }}</td>\n              <td data-label=\"Motivo\">{{ item.reason }}</td>\n              <td data-label=\"Origen\"><span class=\"security-tag\">{{ item.source }}</span></td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Activo\" : \"Inactivo\" }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Eliminar\" aria-label=\"Eliminar\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-envelope\"></i></span>\n      <strong>Sin correos bloqueados</strong>\n      <p>Agrega un correo o dominio para impedir nuevos registros.</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"blocked-email-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">NUEVO BLOQUEO</p>\n          <h2 id=\"blocked-email-title\">Correo o dominio</h2>\n          <p>Los bloqueos activos aplican solo a registros nuevos.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          <label class=\"security-field\">\n            <span>Tipo <b>*</b></span>\n            <select [(ngModel)]=\"form.kind\" name=\"blockedEmailKind\">\n              <option value=\"domain\">Dominio completo</option>\n              <option value=\"email\">Correo exacto</option>\n            </select>\n          </label>\n          <label class=\"security-field\">\n            <span>Motivo <b>*</b></span>\n            <select [(ngModel)]=\"form.reason\" name=\"blockedEmailReason\">\n              @for (reason of blockReasons; track reason.value) {\n                <option [value]=\"reason.value\">{{ reason.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>{{ form.kind === \"email\" ? \"Correo\" : \"Dominio\" }} <b>*</b></span>\n            <input [(ngModel)]=\"form.value\" name=\"blockedEmailValue\" [placeholder]=\"form.kind === 'email' ? 'usuario@dominio.com' : 'dominio.com'\" maxlength=\"254\" autocomplete=\"off\" />\n            <small>Se normaliza a min\u00FAsculas. Un dominio bloquea todos sus correos.</small>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"blockedEmailNotes\" maxlength=\"500\" placeholder=\"Contexto del bloqueo (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-plus]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Bloquear\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n\n@if (importOpen()) {\n  <app-security-json-import-dialog\n    title=\"Importar correos y dominios\"\n    description=\"Carga un JSON con los correos o dominios que quieres bloquear.\"\n    [example]=\"importExample\"\n    [fields]=\"importFields\"\n    [preview]=\"importPreview()\"\n    [saving]=\"importSaving()\"\n    [progress]=\"importProgress()\"\n    [error]=\"importError()\"\n    (reset)=\"clearImportPreview()\"\n    (parsed)=\"onImportParsed($event)\"\n    (confirm)=\"confirmImport()\"\n    (close)=\"closeImport()\"\n  />\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "component", type: SecurityJsonImportDialogComponent, selector: "app-security-json-import-dialog", inputs: ["title", "description", "example", "fields", "preview", "saving", "progress", "error"], outputs: ["parsed", "reset", "confirm", "close"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityBlockedEmailsComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-blocked-emails", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, PaginationComponent, SecurityJsonImportDialogComponent], template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">LISTA NEGRA</p>\n    <h2>Correos y dominios</h2>\n    <p>Bloquea correos exactos o dominios completos (temporales, abuso o fraude).</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openImport()\">\n      <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n      Importar JSON\n    </button>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n      Agregar bloqueo\n    </button>\n  </div>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-envelope\" aria-hidden=\"true\"></i></span>\n      <strong>Bloqueos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar correo o dominio\" aria-label=\"Buscar bloqueos\" />\n      <select [(ngModel)]=\"kind\" name=\"kind\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"email\">Correo exacto</option>\n        <option value=\"domain\">Dominio</option>\n      </select>\n      <select [(ngModel)]=\"status\" name=\"status\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando bloqueos\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar los bloqueos</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">VALOR</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">MOTIVO</th>\n            <th scope=\"col\">ORIGEN</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Valor\"><strong>{{ item.value }}</strong>@if (item.notes) { <small class=\"table-subtext\">{{ item.notes }}</small> }</td>\n              <td data-label=\"Tipo\">{{ item.kind === \"email\" ? \"Correo\" : \"Dominio\" }}</td>\n              <td data-label=\"Motivo\">{{ item.reason }}</td>\n              <td data-label=\"Origen\"><span class=\"security-tag\">{{ item.source }}</span></td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Activo\" : \"Inactivo\" }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Eliminar\" aria-label=\"Eliminar\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-envelope\"></i></span>\n      <strong>Sin correos bloqueados</strong>\n      <p>Agrega un correo o dominio para impedir nuevos registros.</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"blocked-email-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">NUEVO BLOQUEO</p>\n          <h2 id=\"blocked-email-title\">Correo o dominio</h2>\n          <p>Los bloqueos activos aplican solo a registros nuevos.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          <label class=\"security-field\">\n            <span>Tipo <b>*</b></span>\n            <select [(ngModel)]=\"form.kind\" name=\"blockedEmailKind\">\n              <option value=\"domain\">Dominio completo</option>\n              <option value=\"email\">Correo exacto</option>\n            </select>\n          </label>\n          <label class=\"security-field\">\n            <span>Motivo <b>*</b></span>\n            <select [(ngModel)]=\"form.reason\" name=\"blockedEmailReason\">\n              @for (reason of blockReasons; track reason.value) {\n                <option [value]=\"reason.value\">{{ reason.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>{{ form.kind === \"email\" ? \"Correo\" : \"Dominio\" }} <b>*</b></span>\n            <input [(ngModel)]=\"form.value\" name=\"blockedEmailValue\" [placeholder]=\"form.kind === 'email' ? 'usuario@dominio.com' : 'dominio.com'\" maxlength=\"254\" autocomplete=\"off\" />\n            <small>Se normaliza a min\u00FAsculas. Un dominio bloquea todos sus correos.</small>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"blockedEmailNotes\" maxlength=\"500\" placeholder=\"Contexto del bloqueo (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-plus]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Bloquear\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n\n@if (importOpen()) {\n  <app-security-json-import-dialog\n    title=\"Importar correos y dominios\"\n    description=\"Carga un JSON con los correos o dominios que quieres bloquear.\"\n    [example]=\"importExample\"\n    [fields]=\"importFields\"\n    [preview]=\"importPreview()\"\n    [saving]=\"importSaving()\"\n    [progress]=\"importProgress()\"\n    [error]=\"importError()\"\n    (reset)=\"clearImportPreview()\"\n    (parsed)=\"onImportParsed($event)\"\n    (confirm)=\"confirmImport()\"\n    (close)=\"closeImport()\"\n  />\n}\n" }]
        }] });

class SecurityBlockedIpsComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    blockReasons = BLOCK_REASONS;
    service = inject(PlatformSecurityService);
    notifications = inject(NotificationService);
    items = signal([], ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    kind = "";
    status = "";
    dialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "dialogOpen" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    dialogError = signal("", ...(ngDevMode ? [{ debugName: "dialogError" }] : /* istanbul ignore next */ []));
    form = this.emptyForm();
    importExample = `{
  "defaults": { "reason": "import" },
  "items": [
    { "value": "190.85.1.2" },
    { "value": "203.0.113.0/24", "kind": "cidr", "country": "CO" }
  ]
}`;
    importFields = [
        { name: "items", required: true, detail: "Lista de objetos. Cada elemento debe incluir value." },
        { name: "value", required: true, detail: "IP o CIDR a bloquear (190.85.1.2 o 203.0.113.0/24). Obligatorio en cada elemento." },
        { name: "kind", detail: "ip o cidr. Si se omite, se deduce por la presencia de /." },
        { name: "reason", detail: "manual (por defecto), abuse, bot, fraud, disposable o import." },
        { name: "country", detail: "Código ISO de 2 letras; solo informativo (opcional)." },
        { name: "notes", detail: "Texto libre hasta 500 caracteres (opcional)." },
    ];
    importOpen = signal(false, ...(ngDevMode ? [{ debugName: "importOpen" }] : /* istanbul ignore next */ []));
    importSaving = signal(false, ...(ngDevMode ? [{ debugName: "importSaving" }] : /* istanbul ignore next */ []));
    importError = signal("", ...(ngDevMode ? [{ debugName: "importError" }] : /* istanbul ignore next */ []));
    importPreview = signal(null, ...(ngDevMode ? [{ debugName: "importPreview" }] : /* istanbul ignore next */ []));
    importProgress = signal(null, ...(ngDevMode ? [{ debugName: "importProgress" }] : /* istanbul ignore next */ []));
    importItems = signal([], ...(ngDevMode ? [{ debugName: "importItems" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.error.set("");
        this.service.listBlockedIps({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
            kind: this.kind || undefined,
            status: this.status || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.items.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.error.set(error?.error?.message || "No se pudieron cargar las IPs bloqueadas.");
            },
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    openCreate() {
        this.form = this.emptyForm();
        this.dialogError.set("");
        this.dialogOpen.set(true);
    }
    closeDialog() {
        if (this.saving())
            return;
        this.dialogOpen.set(false);
    }
    openImport() {
        this.importOpen.set(true);
        this.importSaving.set(false);
        this.importError.set("");
        this.importPreview.set(null);
        this.importProgress.set(null);
        this.importItems.set([]);
    }
    closeImport() {
        if (this.importSaving())
            return;
        this.importOpen.set(false);
    }
    clearImportPreview() {
        this.importItems.set([]);
        this.importPreview.set(null);
        this.importError.set("");
        this.importProgress.set(null);
    }
    onImportParsed(payload) {
        const result = this.prepareImport(payload);
        this.importItems.set(result.items);
        this.importPreview.set(buildImportPreview(result.values, result.errors));
    }
    async confirmImport() {
        const items = this.importItems();
        if (!items.length)
            return;
        this.importSaving.set(true);
        this.importError.set("");
        this.importProgress.set({ done: 0, total: items.length });
        const failures = await runImportBatch(items, 4, (item) => firstValueFrom(this.service.createBlockedIp(item)), (done, total) => this.importProgress.set({ done, total }));
        this.importSaving.set(false);
        this.applyFilters();
        if (failures.length) {
            this.importError.set(`${failures.length} no se importaron. ${failures.slice(0, 3).join(" | ")}`);
            this.notifications.error("Importación parcial", `${items.length - failures.length} bloqueos creados.`);
            return;
        }
        this.importOpen.set(false);
        this.notifications.success("Importación completada", `${items.length} bloqueos creados.`);
    }
    prepareImport(payload) {
        let root;
        try {
            root = readImportPayload(payload);
        }
        catch (error) {
            return { items: [], values: [], errors: [errorMessage(error)] };
        }
        const items = [];
        const values = [];
        const errors = [];
        root.items.forEach((item, index) => {
            try {
                const data = { ...root.defaults, ...item };
                const value = importText(data["value"]);
                if (!value)
                    throw new Error("valor vacío");
                const kindRaw = importText(data["kind"]).toLowerCase();
                const kind = kindRaw === "ip" || kindRaw === "cidr"
                    ? kindRaw
                    : value.includes("/") ? "cidr" : "ip";
                const country = importText(data["country"]).toUpperCase().slice(0, 2);
                const notes = importText(data["notes"]).slice(0, 500);
                items.push({
                    value,
                    kind,
                    reason: importText(data["reason"]) || "manual",
                    ...(country ? { country } : {}),
                    ...(notes ? { notes } : {}),
                });
                values.push(value);
            }
            catch (error) {
                errors.push(`${index + 1}. ${errorMessage(error)}`);
            }
        });
        return { items, values, errors };
    }
    save() {
        if (!this.form.value.trim()) {
            this.dialogError.set("La IP o el rango CIDR es obligatorio.");
            return;
        }
        this.saving.set(true);
        this.dialogError.set("");
        this.service.createBlockedIp({
            value: this.form.value.trim(),
            kind: this.form.kind,
            reason: this.form.reason,
            country: this.form.country.trim().toUpperCase() || undefined,
            notes: this.form.notes.trim() || undefined,
        }).subscribe({
            next: () => {
                this.saving.set(false);
                this.dialogOpen.set(false);
                this.notifications.success("Bloqueo creado", "La IP o el rango ya no podrá registrarse.");
                this.applyFilters();
            },
            error: (error) => {
                this.saving.set(false);
                this.dialogError.set(error?.error?.message || "No se pudo crear el bloqueo.");
            },
        });
    }
    toggleStatus(item) {
        const status = item.status === "active" ? "inactive" : "active";
        this.service.updateBlockedIp(item.id, { status }).subscribe({
            next: () => {
                this.notifications.success("Estado actualizado", status === "active" ? "El bloqueo vuelve a estar activo." : "El bloqueo quedó inactivo.");
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    remove(item) {
        this.service.deleteBlockedIp(item.id).subscribe({
            next: () => {
                this.notifications.success("Bloqueo eliminado", item.value);
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo eliminar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    emptyForm() {
        return {
            kind: "ip",
            value: "",
            reason: "manual",
            country: "",
            notes: "",
        };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityBlockedIpsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityBlockedIpsComponent, isStandalone: true, selector: "app-security-blocked-ips", ngImport: i0, template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">LISTA NEGRA</p>\n    <h2>IPs y rangos CIDR</h2>\n    <p>Bloquea direcciones exactas o rangos completos en IPv4 e IPv6.</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openImport()\">\n      <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n      Importar JSON\n    </button>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n      Agregar bloqueo\n    </button>\n  </div>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-globe\" aria-hidden=\"true\"></i></span>\n      <strong>Bloqueos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar IP o nota\" aria-label=\"Buscar bloqueos\" />\n      <select [(ngModel)]=\"kind\" name=\"kind\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"ip\">IP exacta</option>\n        <option value=\"cidr\">Rango CIDR</option>\n      </select>\n      <select [(ngModel)]=\"status\" name=\"status\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando bloqueos\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar los bloqueos</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">VALOR</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">PA\u00CDS</th>\n            <th scope=\"col\">MOTIVO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Valor\"><strong>{{ item.value }}</strong>@if (item.notes) { <small class=\"table-subtext\">{{ item.notes }}</small> }</td>\n              <td data-label=\"Tipo\">{{ item.kind === \"cidr\" ? \"Rango CIDR\" : \"IP exacta\" }}</td>\n              <td data-label=\"Pa\u00EDs\">{{ item.country || \"\u2014\" }}</td>\n              <td data-label=\"Motivo\">{{ item.reason }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Activo\" : \"Inactivo\" }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Eliminar\" aria-label=\"Eliminar\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-globe\"></i></span>\n      <strong>Sin IPs bloqueadas</strong>\n      <p>Agrega una IP o rango CIDR para impedir nuevos registros.</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"blocked-ip-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">NUEVO BLOQUEO</p>\n          <h2 id=\"blocked-ip-title\">IP o rango CIDR</h2>\n          <p>Los bloqueos activos aplican solo a registros nuevos.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          <label class=\"security-field\">\n            <span>Tipo <b>*</b></span>\n            <select [(ngModel)]=\"form.kind\" name=\"blockedIpKind\">\n              <option value=\"ip\">IP exacta</option>\n              <option value=\"cidr\">Rango CIDR</option>\n            </select>\n          </label>\n          <label class=\"security-field\">\n            <span>Motivo <b>*</b></span>\n            <select [(ngModel)]=\"form.reason\" name=\"blockedIpReason\">\n              @for (reason of blockReasons; track reason.value) {\n                <option [value]=\"reason.value\">{{ reason.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>{{ form.kind === \"cidr\" ? \"Rango CIDR\" : \"IP\" }} <b>*</b></span>\n            <input [(ngModel)]=\"form.value\" name=\"blockedIpValue\" [placeholder]=\"form.kind === 'cidr' ? '190.85.0.0/24 o 2001:db8::/32' : '190.85.1.2 o 2001:db8::1'\" maxlength=\"64\" autocomplete=\"off\" />\n            <small>Se admiten IPv4 e IPv6. El rango debe incluir el prefijo.</small>\n          </label>\n          <label class=\"security-field\">\n            <span>Pa\u00EDs (opcional)</span>\n            <input [(ngModel)]=\"form.country\" name=\"blockedIpCountry\" maxlength=\"2\" placeholder=\"CO\" autocomplete=\"off\" />\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"blockedIpNotes\" maxlength=\"500\" placeholder=\"Contexto del bloqueo (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-plus]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Bloquear\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n\n@if (importOpen()) {\n  <app-security-json-import-dialog\n    title=\"Importar IPs y rangos\"\n    description=\"Carga un JSON con las IPs o rangos que quieres bloquear.\"\n    [example]=\"importExample\"\n    [fields]=\"importFields\"\n    [preview]=\"importPreview()\"\n    [saving]=\"importSaving()\"\n    [progress]=\"importProgress()\"\n    [error]=\"importError()\"\n    (reset)=\"clearImportPreview()\"\n    (parsed)=\"onImportParsed($event)\"\n    (confirm)=\"confirmImport()\"\n    (close)=\"closeImport()\"\n  />\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "component", type: SecurityJsonImportDialogComponent, selector: "app-security-json-import-dialog", inputs: ["title", "description", "example", "fields", "preview", "saving", "progress", "error"], outputs: ["parsed", "reset", "confirm", "close"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityBlockedIpsComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-blocked-ips", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, PaginationComponent, SecurityJsonImportDialogComponent], template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">LISTA NEGRA</p>\n    <h2>IPs y rangos CIDR</h2>\n    <p>Bloquea direcciones exactas o rangos completos en IPv4 e IPv6.</p>\n  </div>\n  <div class=\"security-table-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"openImport()\">\n      <i class=\"pi pi-file-import\" aria-hidden=\"true\"></i>\n      Importar JSON\n    </button>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n      Agregar bloqueo\n    </button>\n  </div>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-globe\" aria-hidden=\"true\"></i></span>\n      <strong>Bloqueos</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"search\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar IP o nota\" aria-label=\"Buscar bloqueos\" />\n      <select [(ngModel)]=\"kind\" name=\"kind\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"ip\">IP exacta</option>\n        <option value=\"cidr\">Rango CIDR</option>\n      </select>\n      <select [(ngModel)]=\"status\" name=\"status\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando bloqueos\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar los bloqueos</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">VALOR</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">PA\u00CDS</th>\n            <th scope=\"col\">MOTIVO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Valor\"><strong>{{ item.value }}</strong>@if (item.notes) { <small class=\"table-subtext\">{{ item.notes }}</small> }</td>\n              <td data-label=\"Tipo\">{{ item.kind === \"cidr\" ? \"Rango CIDR\" : \"IP exacta\" }}</td>\n              <td data-label=\"Pa\u00EDs\">{{ item.country || \"\u2014\" }}</td>\n              <td data-label=\"Motivo\">{{ item.reason }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Activo\" : \"Inactivo\" }}\n                </span>\n              </td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Eliminar\" aria-label=\"Eliminar\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-globe\"></i></span>\n      <strong>Sin IPs bloqueadas</strong>\n      <p>Agrega una IP o rango CIDR para impedir nuevos registros.</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"blocked-ip-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">NUEVO BLOQUEO</p>\n          <h2 id=\"blocked-ip-title\">IP o rango CIDR</h2>\n          <p>Los bloqueos activos aplican solo a registros nuevos.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          <label class=\"security-field\">\n            <span>Tipo <b>*</b></span>\n            <select [(ngModel)]=\"form.kind\" name=\"blockedIpKind\">\n              <option value=\"ip\">IP exacta</option>\n              <option value=\"cidr\">Rango CIDR</option>\n            </select>\n          </label>\n          <label class=\"security-field\">\n            <span>Motivo <b>*</b></span>\n            <select [(ngModel)]=\"form.reason\" name=\"blockedIpReason\">\n              @for (reason of blockReasons; track reason.value) {\n                <option [value]=\"reason.value\">{{ reason.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>{{ form.kind === \"cidr\" ? \"Rango CIDR\" : \"IP\" }} <b>*</b></span>\n            <input [(ngModel)]=\"form.value\" name=\"blockedIpValue\" [placeholder]=\"form.kind === 'cidr' ? '190.85.0.0/24 o 2001:db8::/32' : '190.85.1.2 o 2001:db8::1'\" maxlength=\"64\" autocomplete=\"off\" />\n            <small>Se admiten IPv4 e IPv6. El rango debe incluir el prefijo.</small>\n          </label>\n          <label class=\"security-field\">\n            <span>Pa\u00EDs (opcional)</span>\n            <input [(ngModel)]=\"form.country\" name=\"blockedIpCountry\" maxlength=\"2\" placeholder=\"CO\" autocomplete=\"off\" />\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"blockedIpNotes\" maxlength=\"500\" placeholder=\"Contexto del bloqueo (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-plus]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Bloquear\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n\n@if (importOpen()) {\n  <app-security-json-import-dialog\n    title=\"Importar IPs y rangos\"\n    description=\"Carga un JSON con las IPs o rangos que quieres bloquear.\"\n    [example]=\"importExample\"\n    [fields]=\"importFields\"\n    [preview]=\"importPreview()\"\n    [saving]=\"importSaving()\"\n    [progress]=\"importProgress()\"\n    [error]=\"importError()\"\n    (reset)=\"clearImportPreview()\"\n    (parsed)=\"onImportParsed($event)\"\n    (confirm)=\"confirmImport()\"\n    (close)=\"closeImport()\"\n  />\n}\n" }]
        }] });

const KIND_LABELS = {
    email: "Correo exacto",
    domain: "Dominio",
    ip: "IP exacta",
    cidr: "Rango CIDR",
};
class SecurityExceptionsComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    kindLabels = KIND_LABELS;
    kinds = Object.keys(KIND_LABELS);
    service = inject(PlatformSecurityService);
    notifications = inject(NotificationService);
    items = signal([], ...(ngDevMode ? [{ debugName: "items" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal("", ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    search = "";
    kind = "";
    status = "";
    dialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "dialogOpen" }] : /* istanbul ignore next */ []));
    editing = signal(null, ...(ngDevMode ? [{ debugName: "editing" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    dialogError = signal("", ...(ngDevMode ? [{ debugName: "dialogError" }] : /* istanbul ignore next */ []));
    form = this.emptyForm();
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.error.set("");
        this.service.listExceptions({
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim() || undefined,
            kind: this.kind || undefined,
            status: this.status || undefined,
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.items.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.error.set(error?.error?.message || "No se pudieron cargar las excepciones.");
            },
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    openCreate() {
        this.editing.set(null);
        this.form = this.emptyForm();
        this.dialogError.set("");
        this.dialogOpen.set(true);
    }
    openEdit(item) {
        this.editing.set(item);
        this.form = {
            kind: item.kind,
            value: item.value,
            status: item.status,
            notes: item.notes ?? "",
        };
        this.dialogError.set("");
        this.dialogOpen.set(true);
    }
    closeDialog() {
        if (this.saving())
            return;
        this.dialogOpen.set(false);
    }
    save() {
        if (!this.form.value.trim()) {
            this.dialogError.set("El valor es obligatorio.");
            return;
        }
        const current = this.editing();
        this.saving.set(true);
        this.dialogError.set("");
        const request = current
            ? this.service.updateException(current.id, {
                kind: this.form.kind,
                value: this.form.value.trim(),
                status: this.form.status,
                notes: this.form.notes.trim(),
            })
            : this.service.createException({
                kind: this.form.kind,
                value: this.form.value.trim(),
                notes: this.form.notes.trim(),
            });
        request.subscribe({
            next: () => {
                this.saving.set(false);
                this.dialogOpen.set(false);
                this.notifications.success(current ? "Excepción actualizada" : "Excepción creada", "El valor podrá registrarse aunque una regla lo bloquee.");
                this.load();
            },
            error: (error) => {
                this.saving.set(false);
                this.dialogError.set(error?.error?.message || "No se pudo guardar la excepción.");
            },
        });
    }
    toggleStatus(item) {
        const status = item.status === "active" ? "inactive" : "active";
        this.service.updateException(item.id, { status }).subscribe({
            next: () => {
                this.notifications.success("Estado actualizado", status === "active" ? "La excepción vuelve a aplicar." : "La excepción quedó apagada.");
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    remove(item) {
        this.service.deleteException(item.id).subscribe({
            next: () => {
                this.notifications.success("Excepción eliminada", item.value);
                this.load();
            },
            error: (error) => this.notifications.error("No se pudo eliminar", error?.error?.message || "Intenta nuevamente."),
        });
    }
    placeholder() {
        if (this.form.kind === "email")
            return "usuario@dominio.com";
        if (this.form.kind === "domain")
            return "dominio.com";
        if (this.form.kind === "ip")
            return "190.85.1.2";
        return "190.85.0.0/24";
    }
    emptyForm() {
        return {
            kind: "email",
            value: "",
            status: "active",
            notes: "",
        };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityExceptionsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SecurityExceptionsComponent, isStandalone: true, selector: "app-security-exceptions", ngImport: i0, template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">SOPORTE</p>\n    <h2>Excepciones</h2>\n    <p>Permiten registrarse a un correo, dominio, IP o rango aunque una regla lo bloquee. No borran la regla original.</p>\n  </div>\n  <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n    <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n    Agregar excepci\u00F3n\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-key\" aria-hidden=\"true\"></i></span>\n      <strong>Permitidos por excepci\u00F3n</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"exceptionSearch\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar valor o nota\" aria-label=\"Buscar excepciones\" />\n      <select [(ngModel)]=\"kind\" name=\"exceptionKind\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"email\">Correo</option>\n        <option value=\"domain\">Dominio</option>\n        <option value=\"ip\">IP</option>\n        <option value=\"cidr\">Rango CIDR</option>\n      </select>\n      <select [(ngModel)]=\"status\" name=\"exceptionStatus\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activas</option>\n        <option value=\"inactive\">Inactivas</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando excepciones\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar las excepciones</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">VALOR</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">NOTAS</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Valor\"><strong>{{ item.value }}</strong></td>\n              <td data-label=\"Tipo\">{{ kindLabels[item.kind] }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Activa\" : \"Inactiva\" }}\n                </span>\n              </td>\n              <td data-label=\"Notas\">{{ item.notes || \"\u2014\" }}</td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" title=\"Editar\" aria-label=\"Editar\" (click)=\"openEdit(item)\"><i class=\"pi pi-pencil\"></i></button>\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Eliminar\" aria-label=\"Eliminar\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-key\"></i></span>\n      <strong>Sin excepciones</strong>\n      <p>Una excepci\u00F3n sirve para atender un caso de soporte sin desactivar la regla que lo bloquea.</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"exception-dialog-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">{{ editing() ? \"EDITAR EXCEPCI\u00D3N\" : \"NUEVA EXCEPCI\u00D3N\" }}</p>\n          <h2 id=\"exception-dialog-title\">{{ editing() ? editing()!.value : \"Permitir un caso puntual\" }}</h2>\n          <p>La excepci\u00F3n anula bloqueos y geocerca; los l\u00EDmites de intentos y el captcha siguen aplicando.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          <label class=\"security-field\">\n            <span>Tipo <b>*</b></span>\n            <select [(ngModel)]=\"form.kind\" name=\"exceptionFormKind\">\n              @for (item of kinds; track item) {\n                <option [value]=\"item\">{{ kindLabels[item] }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"security-field\">\n            <span>Estado <b>*</b></span>\n            <select [(ngModel)]=\"form.status\" name=\"exceptionFormStatus\" [disabled]=\"!editing()\">\n              <option value=\"active\">Activa</option>\n              <option value=\"inactive\">Inactiva</option>\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Valor <b>*</b></span>\n            <input [(ngModel)]=\"form.value\" name=\"exceptionValue\" [placeholder]=\"placeholder()\" maxlength=\"254\" autocomplete=\"off\" />\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"exceptionNotes\" maxlength=\"300\" placeholder=\"Ticket o motivo (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-check]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Guardar\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SecurityExceptionsComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-security-exceptions", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [FormsModule, PaginationComponent], template: "<div class=\"security-section-heading\">\n  <div>\n    <p class=\"eyebrow\">SOPORTE</p>\n    <h2>Excepciones</h2>\n    <p>Permiten registrarse a un correo, dominio, IP o rango aunque una regla lo bloquee. No borran la regla original.</p>\n  </div>\n  <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n    <i class=\"pi pi-plus\" aria-hidden=\"true\"></i>\n    Agregar excepci\u00F3n\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <div class=\"filter-title\">\n      <span class=\"panel-icon\"><i class=\"pi pi-key\" aria-hidden=\"true\"></i></span>\n      <strong>Permitidos por excepci\u00F3n</strong>\n      <span class=\"filter-count\">{{ total() }}</span>\n    </div>\n    <div class=\"feedback-filters\">\n      <input [(ngModel)]=\"search\" name=\"exceptionSearch\" (keyup.enter)=\"applyFilters()\" maxlength=\"100\" placeholder=\"Buscar valor o nota\" aria-label=\"Buscar excepciones\" />\n      <select [(ngModel)]=\"kind\" name=\"exceptionKind\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por tipo\">\n        <option value=\"\">Todos los tipos</option>\n        <option value=\"email\">Correo</option>\n        <option value=\"domain\">Dominio</option>\n        <option value=\"ip\">IP</option>\n        <option value=\"cidr\">Rango CIDR</option>\n      </select>\n      <select [(ngModel)]=\"status\" name=\"exceptionStatus\" (ngModelChange)=\"applyFilters()\" aria-label=\"Filtrar por estado\">\n        <option value=\"\">Todos los estados</option>\n        <option value=\"active\">Activas</option>\n        <option value=\"inactive\">Inactivas</option>\n      </select>\n      <button class=\"button button-secondary button-small\" type=\"button\" (click)=\"applyFilters()\"><i class=\"pi pi-search\"></i> Buscar</button>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando excepciones\u2026</span></div>\n  } @else if (error()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No se pudieron cargar las excepciones</strong>\n      <p>{{ error() }}</p>\n      <button class=\"button button-secondary\" type=\"button\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i> Reintentar</button>\n    </div>\n  } @else if (items().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">VALOR</th>\n            <th scope=\"col\">TIPO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">NOTAS</th>\n            <th scope=\"col\">ACCIONES</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (item of items(); track item.id) {\n            <tr>\n              <td data-label=\"Valor\"><strong>{{ item.value }}</strong></td>\n              <td data-label=\"Tipo\">{{ kindLabels[item.kind] }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"security-tag\" [class.security-tag--active]=\"item.status === 'active'\" [class.security-tag--inactive]=\"item.status !== 'active'\">\n                  {{ item.status === \"active\" ? \"Activa\" : \"Inactiva\" }}\n                </span>\n              </td>\n              <td data-label=\"Notas\">{{ item.notes || \"\u2014\" }}</td>\n              <td data-label=\"Acciones\">\n                <div class=\"security-table-actions\">\n                  <button class=\"icon-button\" type=\"button\" title=\"Editar\" aria-label=\"Editar\" (click)=\"openEdit(item)\"><i class=\"pi pi-pencil\"></i></button>\n                  <button class=\"icon-button\" type=\"button\" [title]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"item.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(item)\">\n                    <i class=\"pi\" [class.pi-pause]=\"item.status === 'active'\" [class.pi-play]=\"item.status !== 'active'\"></i>\n                  </button>\n                  <button class=\"icon-button\" type=\"button\" title=\"Eliminar\" aria-label=\"Eliminar\" (click)=\"remove(item)\"><i class=\"pi pi-trash\"></i></button>\n                </div>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-key\"></i></span>\n      <strong>Sin excepciones</strong>\n      <p>Una excepci\u00F3n sirve para atender un caso de soporte sin desactivar la regla que lo bloquea.</p>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"security-dialog-backdrop\" (click)=\"closeDialog()\">\n    <section class=\"security-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"exception-dialog-title\" (click)=\"$event.stopPropagation()\">\n      <header class=\"security-dialog__heading\">\n        <div>\n          <p class=\"eyebrow\">{{ editing() ? \"EDITAR EXCEPCI\u00D3N\" : \"NUEVA EXCEPCI\u00D3N\" }}</p>\n          <h2 id=\"exception-dialog-title\">{{ editing() ? editing()!.value : \"Permitir un caso puntual\" }}</h2>\n          <p>La excepci\u00F3n anula bloqueos y geocerca; los l\u00EDmites de intentos y el captcha siguen aplicando.</p>\n        </div>\n        <button class=\"icon-button\" type=\"button\" aria-label=\"Cerrar\" (click)=\"closeDialog()\"><i class=\"pi pi-times\"></i></button>\n      </header>\n      <div class=\"security-dialog__body\">\n        @if (dialogError()) { <p class=\"security-error\" role=\"alert\">{{ dialogError() }}</p> }\n        <div class=\"security-form\">\n          <label class=\"security-field\">\n            <span>Tipo <b>*</b></span>\n            <select [(ngModel)]=\"form.kind\" name=\"exceptionFormKind\">\n              @for (item of kinds; track item) {\n                <option [value]=\"item\">{{ kindLabels[item] }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"security-field\">\n            <span>Estado <b>*</b></span>\n            <select [(ngModel)]=\"form.status\" name=\"exceptionFormStatus\" [disabled]=\"!editing()\">\n              <option value=\"active\">Activa</option>\n              <option value=\"inactive\">Inactiva</option>\n            </select>\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Valor <b>*</b></span>\n            <input [(ngModel)]=\"form.value\" name=\"exceptionValue\" [placeholder]=\"placeholder()\" maxlength=\"254\" autocomplete=\"off\" />\n          </label>\n          <label class=\"security-field security-field--wide\">\n            <span>Notas</span>\n            <textarea [(ngModel)]=\"form.notes\" name=\"exceptionNotes\" maxlength=\"300\" placeholder=\"Ticket o motivo (opcional)\"></textarea>\n          </label>\n        </div>\n        <div class=\"security-dialog__actions\">\n          <button class=\"button button-secondary\" type=\"button\" (click)=\"closeDialog()\" [disabled]=\"saving()\">Cancelar</button>\n          <button class=\"button button-primary\" type=\"button\" (click)=\"save()\" [disabled]=\"saving()\">\n            <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-check]=\"!saving()\"></i>\n            {{ saving() ? \"Guardando\u2026\" : \"Guardar\" }}\n          </button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n" }]
        }] });

class SuperadminSecurityComponent {
    activeTab = signal("summary", ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    tabs = [
        { id: "summary", label: "Resumen", icon: "pi pi-shield" },
        { id: "audit", label: "Intentos", icon: "pi pi-history" },
        { id: "countries", label: "Países", icon: "pi pi-flag" },
        { id: "emails", label: "Correos", icon: "pi pi-envelope" },
        { id: "ips", label: "IPs", icon: "pi pi-globe" },
        { id: "exceptions", label: "Excepciones", icon: "pi pi-key" },
    ];
    select(tab) {
        this.activeTab.set(tab);
    }
    onTabKeydown(event, index) {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key))
            return;
        event.preventDefault();
        const last = this.tabs.length - 1;
        let next = index;
        if (event.key === "ArrowRight")
            next = index === last ? 0 : index + 1;
        if (event.key === "ArrowLeft")
            next = index === 0 ? last : index - 1;
        if (event.key === "Home")
            next = 0;
        if (event.key === "End")
            next = last;
        this.activeTab.set(this.tabs[next].id);
        requestAnimationFrame(() => {
            document.getElementById(`security-tab-${this.tabs[next].id}`)?.focus();
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminSecurityComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: SuperadminSecurityComponent, isStandalone: true, selector: "app-superadmin-security", ngImport: i0, template: "<div class=\"security-page\">\n  <header class=\"security-hero spatial-window\">\n    <div class=\"security-hero-copy\">\n      <p class=\"eyebrow\">SUPER ADMIN \u00B7 SEGURIDAD</p>\n      <h1>Seguridad de acceso</h1>\n      <p class=\"heading-subtitle\">Captcha, listas negras, pa\u00EDses permitidos y auditor\u00EDa de registros e inicios de sesi\u00F3n.</p>\n\n      <div class=\"security-status-chips\" aria-label=\"Estado del motor de seguridad\">\n        <span class=\"security-status-chip security-status-chip--on\">\n          <i class=\"pi pi-shield\" aria-hidden=\"true\"></i>\n          Filtro de seguridad activo\n        </span>\n        <span class=\"security-status-chip\">\n          <i class=\"pi pi-check-circle\" aria-hidden=\"true\"></i>\n          Turnstile obligatorio\n        </span>\n        <span class=\"security-status-chip\">\n          <i class=\"pi pi-flag\" aria-hidden=\"true\"></i>\n          Lista blanca de pa\u00EDses\n        </span>\n      </div>\n    </div>\n    <span class=\"security-hero-mark\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n  </header>\n\n  <nav class=\"security-tabs\" role=\"tablist\" aria-label=\"Secciones de seguridad\">\n    @for (tab of tabs; track tab.id; let i = $index) {\n      <button\n        class=\"security-tab\"\n        type=\"button\"\n        role=\"tab\"\n        [id]=\"'security-tab-' + tab.id\"\n        [attr.aria-selected]=\"activeTab() === tab.id\"\n        [attr.aria-controls]=\"'security-panel-' + tab.id\"\n        [attr.tabindex]=\"activeTab() === tab.id ? 0 : -1\"\n        [class.security-tab--active]=\"activeTab() === tab.id\"\n        (click)=\"select(tab.id)\"\n        (keydown)=\"onTabKeydown($event, i)\"\n      >\n        <i [class]=\"tab.icon\" aria-hidden=\"true\"></i>\n        {{ tab.label }}\n      </button>\n    }\n  </nav>\n\n  <div\n    class=\"security-panel\"\n    role=\"tabpanel\"\n    [id]=\"'security-panel-' + activeTab()\"\n    [attr.aria-labelledby]=\"'security-tab-' + activeTab()\"\n  >\n    @switch (activeTab()) {\n      @case (\"summary\") { <app-security-summary /> }\n      @case (\"audit\") { <app-security-audit /> }\n      @case (\"countries\") { <app-security-countries /> }\n      @case (\"emails\") { <app-security-blocked-emails /> }\n      @case (\"ips\") { <app-security-blocked-ips /> }\n      @case (\"exceptions\") { <app-security-exceptions /> }\n    }\n  </div>\n</div>\n", dependencies: [{ kind: "component", type: SecuritySummaryComponent, selector: "app-security-summary" }, { kind: "component", type: SecurityAuditComponent, selector: "app-security-audit" }, { kind: "component", type: SecurityCountriesComponent, selector: "app-security-countries" }, { kind: "component", type: SecurityBlockedEmailsComponent, selector: "app-security-blocked-emails" }, { kind: "component", type: SecurityBlockedIpsComponent, selector: "app-security-blocked-ips" }, { kind: "component", type: SecurityExceptionsComponent, selector: "app-security-exceptions" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuperadminSecurityComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-superadmin-security", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        SecuritySummaryComponent,
                        SecurityAuditComponent,
                        SecurityCountriesComponent,
                        SecurityBlockedEmailsComponent,
                        SecurityBlockedIpsComponent,
                        SecurityExceptionsComponent,
                    ], template: "<div class=\"security-page\">\n  <header class=\"security-hero spatial-window\">\n    <div class=\"security-hero-copy\">\n      <p class=\"eyebrow\">SUPER ADMIN \u00B7 SEGURIDAD</p>\n      <h1>Seguridad de acceso</h1>\n      <p class=\"heading-subtitle\">Captcha, listas negras, pa\u00EDses permitidos y auditor\u00EDa de registros e inicios de sesi\u00F3n.</p>\n\n      <div class=\"security-status-chips\" aria-label=\"Estado del motor de seguridad\">\n        <span class=\"security-status-chip security-status-chip--on\">\n          <i class=\"pi pi-shield\" aria-hidden=\"true\"></i>\n          Filtro de seguridad activo\n        </span>\n        <span class=\"security-status-chip\">\n          <i class=\"pi pi-check-circle\" aria-hidden=\"true\"></i>\n          Turnstile obligatorio\n        </span>\n        <span class=\"security-status-chip\">\n          <i class=\"pi pi-flag\" aria-hidden=\"true\"></i>\n          Lista blanca de pa\u00EDses\n        </span>\n      </div>\n    </div>\n    <span class=\"security-hero-mark\" aria-hidden=\"true\"><i class=\"pi pi-shield\"></i></span>\n  </header>\n\n  <nav class=\"security-tabs\" role=\"tablist\" aria-label=\"Secciones de seguridad\">\n    @for (tab of tabs; track tab.id; let i = $index) {\n      <button\n        class=\"security-tab\"\n        type=\"button\"\n        role=\"tab\"\n        [id]=\"'security-tab-' + tab.id\"\n        [attr.aria-selected]=\"activeTab() === tab.id\"\n        [attr.aria-controls]=\"'security-panel-' + tab.id\"\n        [attr.tabindex]=\"activeTab() === tab.id ? 0 : -1\"\n        [class.security-tab--active]=\"activeTab() === tab.id\"\n        (click)=\"select(tab.id)\"\n        (keydown)=\"onTabKeydown($event, i)\"\n      >\n        <i [class]=\"tab.icon\" aria-hidden=\"true\"></i>\n        {{ tab.label }}\n      </button>\n    }\n  </nav>\n\n  <div\n    class=\"security-panel\"\n    role=\"tabpanel\"\n    [id]=\"'security-panel-' + activeTab()\"\n    [attr.aria-labelledby]=\"'security-tab-' + activeTab()\"\n  >\n    @switch (activeTab()) {\n      @case (\"summary\") { <app-security-summary /> }\n      @case (\"audit\") { <app-security-audit /> }\n      @case (\"countries\") { <app-security-countries /> }\n      @case (\"emails\") { <app-security-blocked-emails /> }\n      @case (\"ips\") { <app-security-blocked-ips /> }\n      @case (\"exceptions\") { <app-security-exceptions /> }\n    }\n  </div>\n</div>\n" }]
        }] });

var superadminSecurity_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    SuperadminSecurityComponent: SuperadminSecurityComponent
});

const MAX_LOGO_BYTES = 200 * 1024;
const ALLOWED_LOGO_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);
function emptyForm() {
    return {
        companyName: "",
        logoUrl: "",
        whatsapp: "",
        phone: "",
        documentType: "CC",
        documentNumber: "",
        nitVerificationDigit: "",
        fiscalAddress: "",
        fiscalCity: "",
        fiscalDepartment: "",
        taxRegime: "",
        invoiceResolutionNumber: "",
        invoiceResolutionDate: "",
        invoicePrefix: "",
        invoiceRangeFrom: "",
        invoiceRangeTo: "",
        invoiceResolutionValidFrom: "",
        invoiceResolutionValidUntil: "",
    };
}
class BusinessProfileSectionComponent {
    companyName = input("", ...(ngDevMode ? [{ debugName: "companyName" }] : /* istanbul ignore next */ []));
    logoUrl = input("", ...(ngDevMode ? [{ debugName: "logoUrl" }] : /* istanbul ignore next */ []));
    whatsapp = input("", ...(ngDevMode ? [{ debugName: "whatsapp" }] : /* istanbul ignore next */ []));
    phone = input("", ...(ngDevMode ? [{ debugName: "phone" }] : /* istanbul ignore next */ []));
    documentType = input("CC", ...(ngDevMode ? [{ debugName: "documentType" }] : /* istanbul ignore next */ []));
    documentNumber = input("", ...(ngDevMode ? [{ debugName: "documentNumber" }] : /* istanbul ignore next */ []));
    nitVerificationDigit = input("", ...(ngDevMode ? [{ debugName: "nitVerificationDigit" }] : /* istanbul ignore next */ []));
    fiscalAddress = input("", ...(ngDevMode ? [{ debugName: "fiscalAddress" }] : /* istanbul ignore next */ []));
    fiscalCity = input("", ...(ngDevMode ? [{ debugName: "fiscalCity" }] : /* istanbul ignore next */ []));
    fiscalDepartment = input("", ...(ngDevMode ? [{ debugName: "fiscalDepartment" }] : /* istanbul ignore next */ []));
    taxRegime = input("", ...(ngDevMode ? [{ debugName: "taxRegime" }] : /* istanbul ignore next */ []));
    invoiceResolutionNumber = input("", ...(ngDevMode ? [{ debugName: "invoiceResolutionNumber" }] : /* istanbul ignore next */ []));
    invoiceResolutionDate = input("", ...(ngDevMode ? [{ debugName: "invoiceResolutionDate" }] : /* istanbul ignore next */ []));
    invoicePrefix = input("", ...(ngDevMode ? [{ debugName: "invoicePrefix" }] : /* istanbul ignore next */ []));
    invoiceRangeFrom = input("", ...(ngDevMode ? [{ debugName: "invoiceRangeFrom" }] : /* istanbul ignore next */ []));
    invoiceRangeTo = input("", ...(ngDevMode ? [{ debugName: "invoiceRangeTo" }] : /* istanbul ignore next */ []));
    invoiceResolutionValidFrom = input("", ...(ngDevMode ? [{ debugName: "invoiceResolutionValidFrom" }] : /* istanbul ignore next */ []));
    invoiceResolutionValidUntil = input("", ...(ngDevMode ? [{ debugName: "invoiceResolutionValidUntil" }] : /* istanbul ignore next */ []));
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    saveChanges = output();
    name = signal("", ...(ngDevMode ? [{ debugName: "name" }] : /* istanbul ignore next */ []));
    logo = signal("", ...(ngDevMode ? [{ debugName: "logo" }] : /* istanbul ignore next */ []));
    whatsappValue = signal("", ...(ngDevMode ? [{ debugName: "whatsappValue" }] : /* istanbul ignore next */ []));
    form = signal(emptyForm(), ...(ngDevMode ? [{ debugName: "form" }] : /* istanbul ignore next */ []));
    logoError = signal("", ...(ngDevMode ? [{ debugName: "logoError" }] : /* istanbul ignore next */ []));
    constructor() {
        effect(() => {
            this.name.set(this.companyName());
            this.logo.set(this.logoUrl());
            this.whatsappValue.set(this.whatsapp());
            this.form.set({
                companyName: this.companyName(),
                logoUrl: this.logoUrl(),
                whatsapp: this.whatsapp(),
                phone: this.phone(),
                documentType: this.documentType() || "CC",
                documentNumber: this.documentNumber(),
                nitVerificationDigit: this.nitVerificationDigit(),
                fiscalAddress: this.fiscalAddress(),
                fiscalCity: this.fiscalCity(),
                fiscalDepartment: this.fiscalDepartment(),
                taxRegime: this.taxRegime(),
                invoiceResolutionNumber: this.invoiceResolutionNumber(),
                invoiceResolutionDate: this.invoiceResolutionDate(),
                invoicePrefix: this.invoicePrefix(),
                invoiceRangeFrom: this.invoiceRangeFrom(),
                invoiceRangeTo: this.invoiceRangeTo(),
                invoiceResolutionValidFrom: this.invoiceResolutionValidFrom(),
                invoiceResolutionValidUntil: this.invoiceResolutionValidUntil(),
            });
        });
    }
    setField(field, value) {
        this.form.update((current) => ({ ...current, [field]: value }));
    }
    onLogoSelected(event) {
        const input = event.target;
        const file = input.files?.[0];
        input.value = "";
        if (!file)
            return;
        if (!ALLOWED_LOGO_TYPES.has(file.type)) {
            this.logoError.set("Usa un logo en PNG, JPG o WebP.");
            return;
        }
        if (file.size > MAX_LOGO_BYTES) {
            this.logoError.set("El logo no puede superar 200 KB.");
            return;
        }
        const reader = new FileReader();
        reader.onload = () => {
            this.logo.set(String(reader.result ?? ""));
            this.logoError.set("");
        };
        reader.onerror = () => this.logoError.set("No se pudo leer el logo.");
        reader.readAsDataURL(file);
    }
    removeLogo() {
        this.logo.set("");
        this.logoError.set("");
    }
    submit() {
        const form = this.form();
        const clean = (value) => String(value ?? "").trim();
        this.saveChanges.emit({
            companyName: clean(this.name()),
            logoUrl: this.logo(),
            whatsapp: clean(this.whatsappValue()),
            phone: clean(form.phone),
            documentType: form.documentType || "CC",
            documentNumber: clean(form.documentNumber).toUpperCase(),
            nitVerificationDigit: clean(form.nitVerificationDigit),
            fiscalAddress: clean(form.fiscalAddress),
            fiscalCity: clean(form.fiscalCity),
            fiscalDepartment: clean(form.fiscalDepartment),
            taxRegime: clean(form.taxRegime),
            invoiceResolutionNumber: clean(form.invoiceResolutionNumber),
            invoiceResolutionDate: clean(form.invoiceResolutionDate),
            invoicePrefix: clean(form.invoicePrefix).toUpperCase(),
            invoiceRangeFrom: clean(form.invoiceRangeFrom),
            invoiceRangeTo: clean(form.invoiceRangeTo),
            invoiceResolutionValidFrom: clean(form.invoiceResolutionValidFrom),
            invoiceResolutionValidUntil: clean(form.invoiceResolutionValidUntil),
        });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BusinessProfileSectionComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: BusinessProfileSectionComponent, isStandalone: true, selector: "app-business-profile-section", inputs: { companyName: { classPropertyName: "companyName", publicName: "companyName", isSignal: true, isRequired: false, transformFunction: null }, logoUrl: { classPropertyName: "logoUrl", publicName: "logoUrl", isSignal: true, isRequired: false, transformFunction: null }, whatsapp: { classPropertyName: "whatsapp", publicName: "whatsapp", isSignal: true, isRequired: false, transformFunction: null }, phone: { classPropertyName: "phone", publicName: "phone", isSignal: true, isRequired: false, transformFunction: null }, documentType: { classPropertyName: "documentType", publicName: "documentType", isSignal: true, isRequired: false, transformFunction: null }, documentNumber: { classPropertyName: "documentNumber", publicName: "documentNumber", isSignal: true, isRequired: false, transformFunction: null }, nitVerificationDigit: { classPropertyName: "nitVerificationDigit", publicName: "nitVerificationDigit", isSignal: true, isRequired: false, transformFunction: null }, fiscalAddress: { classPropertyName: "fiscalAddress", publicName: "fiscalAddress", isSignal: true, isRequired: false, transformFunction: null }, fiscalCity: { classPropertyName: "fiscalCity", publicName: "fiscalCity", isSignal: true, isRequired: false, transformFunction: null }, fiscalDepartment: { classPropertyName: "fiscalDepartment", publicName: "fiscalDepartment", isSignal: true, isRequired: false, transformFunction: null }, taxRegime: { classPropertyName: "taxRegime", publicName: "taxRegime", isSignal: true, isRequired: false, transformFunction: null }, invoiceResolutionNumber: { classPropertyName: "invoiceResolutionNumber", publicName: "invoiceResolutionNumber", isSignal: true, isRequired: false, transformFunction: null }, invoiceResolutionDate: { classPropertyName: "invoiceResolutionDate", publicName: "invoiceResolutionDate", isSignal: true, isRequired: false, transformFunction: null }, invoicePrefix: { classPropertyName: "invoicePrefix", publicName: "invoicePrefix", isSignal: true, isRequired: false, transformFunction: null }, invoiceRangeFrom: { classPropertyName: "invoiceRangeFrom", publicName: "invoiceRangeFrom", isSignal: true, isRequired: false, transformFunction: null }, invoiceRangeTo: { classPropertyName: "invoiceRangeTo", publicName: "invoiceRangeTo", isSignal: true, isRequired: false, transformFunction: null }, invoiceResolutionValidFrom: { classPropertyName: "invoiceResolutionValidFrom", publicName: "invoiceResolutionValidFrom", isSignal: true, isRequired: false, transformFunction: null }, invoiceResolutionValidUntil: { classPropertyName: "invoiceResolutionValidUntil", publicName: "invoiceResolutionValidUntil", isSignal: true, isRequired: false, transformFunction: null }, saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { saveChanges: "saveChanges" }, ngImport: i0, template: "<section class=\"panel profile-settings-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">DETALLES DE LA EMPRESA</p>\n      <h3>Negocio y facturaci\u00F3n</h3>\n      <p>Configura el nombre, logo, contacto y datos fiscales/DIAN que se imprimen en tus comprobantes.</p>\n    </div>\n    <span class=\"section-mark\"><i class=\"pi pi-shop\" aria-hidden=\"true\"></i></span>\n  </div>\n\n  <form class=\"profile-form\" (ngSubmit)=\"submit()\">\n    <div class=\"profile-logo-row\">\n      <span class=\"profile-logo-preview\">\n        @if (logo()) {\n          <img [src]=\"logo()\" [alt]=\"'Logo de ' + (name() || 'la empresa')\" />\n        } @else {\n          <i class=\"pi pi-image\" aria-hidden=\"true\"></i>\n        }\n      </span>\n      <div class=\"profile-logo-copy\">\n        <strong>Logo de la empresa</strong>\n        <p>PNG, JPG o WebP \u00B7 m\u00E1ximo 200 KB. Se usar\u00E1 en tickets y reportes.</p>\n        @if (logoError()) {\n          <p class=\"form-error\" role=\"alert\">{{ logoError() }}</p>\n        }\n        <div class=\"profile-logo-actions\">\n          <input #logoInput type=\"file\" accept=\"image/png,image/jpeg,image/webp\" hidden (change)=\"onLogoSelected($event)\" />\n          <button type=\"button\" class=\"button button-secondary button-small\" (click)=\"logoInput.click()\">\n            <i class=\"pi pi-upload\" aria-hidden=\"true\"></i> Subir logo\n          </button>\n          @if (logo()) {\n            <button type=\"button\" class=\"button-link-danger\" (click)=\"removeLogo()\" aria-label=\"Quitar logo\">\n              <i class=\"pi pi-trash\" aria-hidden=\"true\"></i> Quitar\n            </button>\n          }\n        </div>\n      </div>\n    </div>\n\n    <label class=\"form-field profile-field-spaced\">\n      <span>Nombre o raz\u00F3n social <b>*</b></span>\n      <input\n        [ngModel]=\"name()\"\n        (ngModelChange)=\"name.set($event)\"\n        name=\"companyName\"\n        autocomplete=\"organization\"\n        maxlength=\"100\"\n        minlength=\"2\"\n        required\n      />\n    </label>\n\n    <label class=\"form-field profile-field-spaced\">\n      <span>WhatsApp de la empresa</span>\n      <input\n        type=\"tel\"\n        [ngModel]=\"whatsappValue()\"\n        (ngModelChange)=\"whatsappValue.set($event)\"\n        name=\"whatsapp\"\n        autocomplete=\"tel\"\n        maxlength=\"20\"\n        placeholder=\"+57 300 123 4567\"\n      />\n      <small class=\"field-hint-inline\">Se usar\u00E1 en el cat\u00E1logo p\u00FAblico para que los clientes pidan informaci\u00F3n.</small>\n    </label>\n\n    <p class=\"profile-form-section-title\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i> Datos fiscales del emisor</p>\n    <div class=\"profile-field-grid\">\n      <label class=\"form-field\">\n        <span>Tipo de documento</span>\n        <select\n          [ngModel]=\"form().documentType\"\n          (ngModelChange)=\"setField('documentType', $event)\"\n          name=\"documentType\"\n        >\n          <option value=\"NIT\">NIT</option>\n          <option value=\"CC\">C\u00E9dula de ciudadan\u00EDa</option>\n        </select>\n      </label>\n      <label class=\"form-field\">\n        <span>N\u00FAmero de documento / NIT</span>\n        <input\n          [ngModel]=\"form().documentNumber\"\n          (ngModelChange)=\"setField('documentNumber', $event)\"\n          name=\"documentNumber\"\n          maxlength=\"40\"\n          placeholder=\"Ej. 900123456\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>D\u00EDgito de verificaci\u00F3n (DV)</span>\n        <input\n          [ngModel]=\"form().nitVerificationDigit\"\n          (ngModelChange)=\"setField('nitVerificationDigit', $event)\"\n          name=\"nitVerificationDigit\"\n          maxlength=\"1\"\n          inputmode=\"numeric\"\n          placeholder=\"Ej. 7\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Tel\u00E9fono</span>\n        <input\n          type=\"tel\"\n          [ngModel]=\"form().phone\"\n          (ngModelChange)=\"setField('phone', $event)\"\n          name=\"phone\"\n          maxlength=\"40\"\n          placeholder=\"+57 300 123 4567\"\n        />\n      </label>\n      <label class=\"form-field form-field--wide\">\n        <span>Direcci\u00F3n</span>\n        <input\n          [ngModel]=\"form().fiscalAddress\"\n          (ngModelChange)=\"setField('fiscalAddress', $event)\"\n          name=\"fiscalAddress\"\n          maxlength=\"200\"\n          placeholder=\"Ej. Cra 10 # 20-30, Local 2\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Ciudad / municipio</span>\n        <input\n          [ngModel]=\"form().fiscalCity\"\n          (ngModelChange)=\"setField('fiscalCity', $event)\"\n          name=\"fiscalCity\"\n          maxlength=\"100\"\n          placeholder=\"Ej. Medell\u00EDn\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Departamento</span>\n        <input\n          [ngModel]=\"form().fiscalDepartment\"\n          (ngModelChange)=\"setField('fiscalDepartment', $event)\"\n          name=\"fiscalDepartment\"\n          maxlength=\"100\"\n          placeholder=\"Ej. Antioquia\"\n        />\n      </label>\n      <label class=\"form-field form-field--wide\">\n        <span>R\u00E9gimen / responsabilidad tributaria</span>\n        <select\n          [ngModel]=\"form().taxRegime\"\n          (ngModelChange)=\"setField('taxRegime', $event)\"\n          name=\"taxRegime\"\n        >\n          <option value=\"\">Sin especificar</option>\n          <option value=\"responsable_iva\">Responsable de IVA</option>\n          <option value=\"no_responsable\">No responsable de IVA</option>\n          <option value=\"regimen_simple\">R\u00E9gimen Simple de Tributaci\u00F3n</option>\n          <option value=\"retenedor\">Agente retenedor</option>\n          <option value=\"autorretenedor\">Autorretenedor</option>\n        </select>\n      </label>\n    </div>\n\n    <p class=\"profile-form-section-title\"><i class=\"pi pi-file\" aria-hidden=\"true\"></i> Resoluci\u00F3n DIAN de autorizaci\u00F3n de numeraci\u00F3n</p>\n    <div class=\"profile-field-grid\">\n      <label class=\"form-field\">\n        <span>N\u00FAmero de resoluci\u00F3n</span>\n        <input\n          [ngModel]=\"form().invoiceResolutionNumber\"\n          (ngModelChange)=\"setField('invoiceResolutionNumber', $event)\"\n          name=\"invoiceResolutionNumber\"\n          maxlength=\"60\"\n          placeholder=\"Ej. 18762000012345\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Fecha de resoluci\u00F3n</span>\n        <input\n          type=\"date\"\n          [ngModel]=\"form().invoiceResolutionDate\"\n          (ngModelChange)=\"setField('invoiceResolutionDate', $event)\"\n          name=\"invoiceResolutionDate\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Prefijo</span>\n        <input\n          [ngModel]=\"form().invoicePrefix\"\n          (ngModelChange)=\"setField('invoicePrefix', $event)\"\n          name=\"invoicePrefix\"\n          maxlength=\"4\"\n          placeholder=\"Ej. FE\"\n        />\n      </label>\n      <span class=\"profile-field-spacer\" aria-hidden=\"true\"></span>\n      <label class=\"form-field\">\n        <span>Rango desde</span>\n        <input\n          [ngModel]=\"form().invoiceRangeFrom\"\n          (ngModelChange)=\"setField('invoiceRangeFrom', $event)\"\n          name=\"invoiceRangeFrom\"\n          maxlength=\"20\"\n          inputmode=\"numeric\"\n          placeholder=\"Ej. 1\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Rango hasta</span>\n        <input\n          [ngModel]=\"form().invoiceRangeTo\"\n          (ngModelChange)=\"setField('invoiceRangeTo', $event)\"\n          name=\"invoiceRangeTo\"\n          maxlength=\"20\"\n          inputmode=\"numeric\"\n          placeholder=\"Ej. 5000\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Vigencia desde</span>\n        <input\n          type=\"date\"\n          [ngModel]=\"form().invoiceResolutionValidFrom\"\n          (ngModelChange)=\"setField('invoiceResolutionValidFrom', $event)\"\n          name=\"invoiceResolutionValidFrom\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Vigencia hasta</span>\n        <input\n          type=\"date\"\n          [ngModel]=\"form().invoiceResolutionValidUntil\"\n          (ngModelChange)=\"setField('invoiceResolutionValidUntil', $event)\"\n          name=\"invoiceResolutionValidUntil\"\n        />\n      </label>\n    </div>\n\n    <p class=\"form-hint\">\n      <i class=\"pi pi-info-circle\" aria-hidden=\"true\"></i>\n      Estos datos se imprimen en el comprobante interno de venta. NemKit no emite la factura electr\u00F3nica validada por la DIAN (CUFE, firma y QR); el responsable de facturaci\u00F3n debe gestionarla con su proveedor tecnol\u00F3gico autorizado.\n    </p>\n\n    <div class=\"profile-form-footer\">\n      <button class=\"button button-primary\" [disabled]=\"saving()\">\n        <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-check'\" aria-hidden=\"true\"></i>\n        {{ saving() ? \"Guardando\u2026\" : \"Guardar negocio\" }}\n      </button>\n    </div>\n  </form>\n</section>\n", styles: [".profile-logo-row{display:flex;align-items:center;gap:14px}.profile-logo-preview{display:grid;width:72px;height:72px;flex:0 0 auto;place-items:center;overflow:hidden;border:1px solid var(--color-border);border-radius:14px;color:var(--color-text-muted);background:var(--color-surface);font-size:24px}.profile-logo-preview img{width:100%;height:100%;object-fit:contain}.profile-logo-copy{display:grid;min-width:0;gap:4px}.profile-logo-copy strong{color:var(--color-text);font-size:12px}.profile-logo-copy p{margin:0;color:var(--color-text-secondary);font-size:10px}.profile-logo-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.form-error{margin:0;color:var(--color-error);font-size:10px}@media(max-width:640px){.profile-logo-row{align-items:flex-start}}.profile-form-section-title{display:flex;align-items:center;gap:6px;margin:20px 0 10px;padding-top:14px;border-top:1px solid rgba(30,42,36,.28);color:var(--color-text-secondary);font-size:9px;font-weight:700;letter-spacing:.9px;text-transform:uppercase}.profile-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.profile-field-grid .form-field--wide{grid-column:1 / -1}.profile-field-spacer{display:block}@media(max-width:640px){.profile-field-grid{grid-template-columns:1fr}.profile-field-spacer{display:none}}\n"], dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MinLengthValidator, selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]", inputs: ["minlength"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BusinessProfileSectionComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-business-profile-section", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"panel profile-settings-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">DETALLES DE LA EMPRESA</p>\n      <h3>Negocio y facturaci\u00F3n</h3>\n      <p>Configura el nombre, logo, contacto y datos fiscales/DIAN que se imprimen en tus comprobantes.</p>\n    </div>\n    <span class=\"section-mark\"><i class=\"pi pi-shop\" aria-hidden=\"true\"></i></span>\n  </div>\n\n  <form class=\"profile-form\" (ngSubmit)=\"submit()\">\n    <div class=\"profile-logo-row\">\n      <span class=\"profile-logo-preview\">\n        @if (logo()) {\n          <img [src]=\"logo()\" [alt]=\"'Logo de ' + (name() || 'la empresa')\" />\n        } @else {\n          <i class=\"pi pi-image\" aria-hidden=\"true\"></i>\n        }\n      </span>\n      <div class=\"profile-logo-copy\">\n        <strong>Logo de la empresa</strong>\n        <p>PNG, JPG o WebP \u00B7 m\u00E1ximo 200 KB. Se usar\u00E1 en tickets y reportes.</p>\n        @if (logoError()) {\n          <p class=\"form-error\" role=\"alert\">{{ logoError() }}</p>\n        }\n        <div class=\"profile-logo-actions\">\n          <input #logoInput type=\"file\" accept=\"image/png,image/jpeg,image/webp\" hidden (change)=\"onLogoSelected($event)\" />\n          <button type=\"button\" class=\"button button-secondary button-small\" (click)=\"logoInput.click()\">\n            <i class=\"pi pi-upload\" aria-hidden=\"true\"></i> Subir logo\n          </button>\n          @if (logo()) {\n            <button type=\"button\" class=\"button-link-danger\" (click)=\"removeLogo()\" aria-label=\"Quitar logo\">\n              <i class=\"pi pi-trash\" aria-hidden=\"true\"></i> Quitar\n            </button>\n          }\n        </div>\n      </div>\n    </div>\n\n    <label class=\"form-field profile-field-spaced\">\n      <span>Nombre o raz\u00F3n social <b>*</b></span>\n      <input\n        [ngModel]=\"name()\"\n        (ngModelChange)=\"name.set($event)\"\n        name=\"companyName\"\n        autocomplete=\"organization\"\n        maxlength=\"100\"\n        minlength=\"2\"\n        required\n      />\n    </label>\n\n    <label class=\"form-field profile-field-spaced\">\n      <span>WhatsApp de la empresa</span>\n      <input\n        type=\"tel\"\n        [ngModel]=\"whatsappValue()\"\n        (ngModelChange)=\"whatsappValue.set($event)\"\n        name=\"whatsapp\"\n        autocomplete=\"tel\"\n        maxlength=\"20\"\n        placeholder=\"+57 300 123 4567\"\n      />\n      <small class=\"field-hint-inline\">Se usar\u00E1 en el cat\u00E1logo p\u00FAblico para que los clientes pidan informaci\u00F3n.</small>\n    </label>\n\n    <p class=\"profile-form-section-title\"><i class=\"pi pi-id-card\" aria-hidden=\"true\"></i> Datos fiscales del emisor</p>\n    <div class=\"profile-field-grid\">\n      <label class=\"form-field\">\n        <span>Tipo de documento</span>\n        <select\n          [ngModel]=\"form().documentType\"\n          (ngModelChange)=\"setField('documentType', $event)\"\n          name=\"documentType\"\n        >\n          <option value=\"NIT\">NIT</option>\n          <option value=\"CC\">C\u00E9dula de ciudadan\u00EDa</option>\n        </select>\n      </label>\n      <label class=\"form-field\">\n        <span>N\u00FAmero de documento / NIT</span>\n        <input\n          [ngModel]=\"form().documentNumber\"\n          (ngModelChange)=\"setField('documentNumber', $event)\"\n          name=\"documentNumber\"\n          maxlength=\"40\"\n          placeholder=\"Ej. 900123456\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>D\u00EDgito de verificaci\u00F3n (DV)</span>\n        <input\n          [ngModel]=\"form().nitVerificationDigit\"\n          (ngModelChange)=\"setField('nitVerificationDigit', $event)\"\n          name=\"nitVerificationDigit\"\n          maxlength=\"1\"\n          inputmode=\"numeric\"\n          placeholder=\"Ej. 7\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Tel\u00E9fono</span>\n        <input\n          type=\"tel\"\n          [ngModel]=\"form().phone\"\n          (ngModelChange)=\"setField('phone', $event)\"\n          name=\"phone\"\n          maxlength=\"40\"\n          placeholder=\"+57 300 123 4567\"\n        />\n      </label>\n      <label class=\"form-field form-field--wide\">\n        <span>Direcci\u00F3n</span>\n        <input\n          [ngModel]=\"form().fiscalAddress\"\n          (ngModelChange)=\"setField('fiscalAddress', $event)\"\n          name=\"fiscalAddress\"\n          maxlength=\"200\"\n          placeholder=\"Ej. Cra 10 # 20-30, Local 2\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Ciudad / municipio</span>\n        <input\n          [ngModel]=\"form().fiscalCity\"\n          (ngModelChange)=\"setField('fiscalCity', $event)\"\n          name=\"fiscalCity\"\n          maxlength=\"100\"\n          placeholder=\"Ej. Medell\u00EDn\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Departamento</span>\n        <input\n          [ngModel]=\"form().fiscalDepartment\"\n          (ngModelChange)=\"setField('fiscalDepartment', $event)\"\n          name=\"fiscalDepartment\"\n          maxlength=\"100\"\n          placeholder=\"Ej. Antioquia\"\n        />\n      </label>\n      <label class=\"form-field form-field--wide\">\n        <span>R\u00E9gimen / responsabilidad tributaria</span>\n        <select\n          [ngModel]=\"form().taxRegime\"\n          (ngModelChange)=\"setField('taxRegime', $event)\"\n          name=\"taxRegime\"\n        >\n          <option value=\"\">Sin especificar</option>\n          <option value=\"responsable_iva\">Responsable de IVA</option>\n          <option value=\"no_responsable\">No responsable de IVA</option>\n          <option value=\"regimen_simple\">R\u00E9gimen Simple de Tributaci\u00F3n</option>\n          <option value=\"retenedor\">Agente retenedor</option>\n          <option value=\"autorretenedor\">Autorretenedor</option>\n        </select>\n      </label>\n    </div>\n\n    <p class=\"profile-form-section-title\"><i class=\"pi pi-file\" aria-hidden=\"true\"></i> Resoluci\u00F3n DIAN de autorizaci\u00F3n de numeraci\u00F3n</p>\n    <div class=\"profile-field-grid\">\n      <label class=\"form-field\">\n        <span>N\u00FAmero de resoluci\u00F3n</span>\n        <input\n          [ngModel]=\"form().invoiceResolutionNumber\"\n          (ngModelChange)=\"setField('invoiceResolutionNumber', $event)\"\n          name=\"invoiceResolutionNumber\"\n          maxlength=\"60\"\n          placeholder=\"Ej. 18762000012345\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Fecha de resoluci\u00F3n</span>\n        <input\n          type=\"date\"\n          [ngModel]=\"form().invoiceResolutionDate\"\n          (ngModelChange)=\"setField('invoiceResolutionDate', $event)\"\n          name=\"invoiceResolutionDate\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Prefijo</span>\n        <input\n          [ngModel]=\"form().invoicePrefix\"\n          (ngModelChange)=\"setField('invoicePrefix', $event)\"\n          name=\"invoicePrefix\"\n          maxlength=\"4\"\n          placeholder=\"Ej. FE\"\n        />\n      </label>\n      <span class=\"profile-field-spacer\" aria-hidden=\"true\"></span>\n      <label class=\"form-field\">\n        <span>Rango desde</span>\n        <input\n          [ngModel]=\"form().invoiceRangeFrom\"\n          (ngModelChange)=\"setField('invoiceRangeFrom', $event)\"\n          name=\"invoiceRangeFrom\"\n          maxlength=\"20\"\n          inputmode=\"numeric\"\n          placeholder=\"Ej. 1\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Rango hasta</span>\n        <input\n          [ngModel]=\"form().invoiceRangeTo\"\n          (ngModelChange)=\"setField('invoiceRangeTo', $event)\"\n          name=\"invoiceRangeTo\"\n          maxlength=\"20\"\n          inputmode=\"numeric\"\n          placeholder=\"Ej. 5000\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Vigencia desde</span>\n        <input\n          type=\"date\"\n          [ngModel]=\"form().invoiceResolutionValidFrom\"\n          (ngModelChange)=\"setField('invoiceResolutionValidFrom', $event)\"\n          name=\"invoiceResolutionValidFrom\"\n        />\n      </label>\n      <label class=\"form-field\">\n        <span>Vigencia hasta</span>\n        <input\n          type=\"date\"\n          [ngModel]=\"form().invoiceResolutionValidUntil\"\n          (ngModelChange)=\"setField('invoiceResolutionValidUntil', $event)\"\n          name=\"invoiceResolutionValidUntil\"\n        />\n      </label>\n    </div>\n\n    <p class=\"form-hint\">\n      <i class=\"pi pi-info-circle\" aria-hidden=\"true\"></i>\n      Estos datos se imprimen en el comprobante interno de venta. NemKit no emite la factura electr\u00F3nica validada por la DIAN (CUFE, firma y QR); el responsable de facturaci\u00F3n debe gestionarla con su proveedor tecnol\u00F3gico autorizado.\n    </p>\n\n    <div class=\"profile-form-footer\">\n      <button class=\"button button-primary\" [disabled]=\"saving()\">\n        <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-check'\" aria-hidden=\"true\"></i>\n        {{ saving() ? \"Guardando\u2026\" : \"Guardar negocio\" }}\n      </button>\n    </div>\n  </form>\n</section>\n", styles: [".profile-logo-row{display:flex;align-items:center;gap:14px}.profile-logo-preview{display:grid;width:72px;height:72px;flex:0 0 auto;place-items:center;overflow:hidden;border:1px solid var(--color-border);border-radius:14px;color:var(--color-text-muted);background:var(--color-surface);font-size:24px}.profile-logo-preview img{width:100%;height:100%;object-fit:contain}.profile-logo-copy{display:grid;min-width:0;gap:4px}.profile-logo-copy strong{color:var(--color-text);font-size:12px}.profile-logo-copy p{margin:0;color:var(--color-text-secondary);font-size:10px}.profile-logo-actions{display:flex;flex-wrap:wrap;gap:8px;margin-top:6px}.form-error{margin:0;color:var(--color-error);font-size:10px}@media(max-width:640px){.profile-logo-row{align-items:flex-start}}.profile-form-section-title{display:flex;align-items:center;gap:6px;margin:20px 0 10px;padding-top:14px;border-top:1px solid rgba(30,42,36,.28);color:var(--color-text-secondary);font-size:9px;font-weight:700;letter-spacing:.9px;text-transform:uppercase}.profile-field-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px}.profile-field-grid .form-field--wide{grid-column:1 / -1}.profile-field-spacer{display:block}@media(max-width:640px){.profile-field-grid{grid-template-columns:1fr}.profile-field-spacer{display:none}}\n"] }]
        }], ctorParameters: () => [], propDecorators: { companyName: [{ type: i0.Input, args: [{ isSignal: true, alias: "companyName", required: false }] }], logoUrl: [{ type: i0.Input, args: [{ isSignal: true, alias: "logoUrl", required: false }] }], whatsapp: [{ type: i0.Input, args: [{ isSignal: true, alias: "whatsapp", required: false }] }], phone: [{ type: i0.Input, args: [{ isSignal: true, alias: "phone", required: false }] }], documentType: [{ type: i0.Input, args: [{ isSignal: true, alias: "documentType", required: false }] }], documentNumber: [{ type: i0.Input, args: [{ isSignal: true, alias: "documentNumber", required: false }] }], nitVerificationDigit: [{ type: i0.Input, args: [{ isSignal: true, alias: "nitVerificationDigit", required: false }] }], fiscalAddress: [{ type: i0.Input, args: [{ isSignal: true, alias: "fiscalAddress", required: false }] }], fiscalCity: [{ type: i0.Input, args: [{ isSignal: true, alias: "fiscalCity", required: false }] }], fiscalDepartment: [{ type: i0.Input, args: [{ isSignal: true, alias: "fiscalDepartment", required: false }] }], taxRegime: [{ type: i0.Input, args: [{ isSignal: true, alias: "taxRegime", required: false }] }], invoiceResolutionNumber: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoiceResolutionNumber", required: false }] }], invoiceResolutionDate: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoiceResolutionDate", required: false }] }], invoicePrefix: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoicePrefix", required: false }] }], invoiceRangeFrom: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoiceRangeFrom", required: false }] }], invoiceRangeTo: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoiceRangeTo", required: false }] }], invoiceResolutionValidFrom: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoiceResolutionValidFrom", required: false }] }], invoiceResolutionValidUntil: [{ type: i0.Input, args: [{ isSignal: true, alias: "invoiceResolutionValidUntil", required: false }] }], saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], saveChanges: [{ type: i0.Output, args: ["saveChanges"] }] } });

/** Detalles de la cuenta y roles del usuario. */
class ProfileAccountCardComponent {
    user = input.required(...(ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileAccountCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ProfileAccountCardComponent, isStandalone: true, selector: "app-profile-account-card", inputs: { user: { classPropertyName: "user", publicName: "user", isSignal: true, isRequired: true, transformFunction: null } }, ngImport: i0, template: "<section class=\"panel account-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">DETALLES</p>\n      <h3>Tu cuenta</h3>\n    </div>\n    <span class=\"section-mark\"><i class=\"pi pi-id-card\"></i></span>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon\"><i class=\"pi pi-hashtag\"></i></span>\n    <div>\n      <small>ID de usuario</small>\n      <strong class=\"profile-id\">{{ user().id }}</strong>\n    </div>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon account-detail-icon--ochre\">\n      <i class=\"pi pi-users\"></i>\n    </span>\n    <div>\n      <small>Roles</small>\n      <span class=\"role-list\">\n        @for (role of user().roles; track role) {\n          <span class=\"role-pill\">{{ role }}</span>\n        }\n      </span>\n    </div>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon account-detail-icon--lavender\">\n      <i class=\"pi pi-calendar\"></i>\n    </span>\n    <div>\n      <small>Miembro desde</small>\n      <strong>{{ user().createdAt | date: \"d MMMM y\" }}</strong>\n    </div>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon\"><i class=\"pi pi-sync\"></i></span>\n    <div>\n      <small>\u00DAltima actualizaci\u00F3n</small>\n      <strong>{{ user().updatedAt | date: \"d MMM y, HH:mm\" }}</strong>\n    </div>\n  </div>\n</section>\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileAccountCardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile-account-card", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"panel account-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">DETALLES</p>\n      <h3>Tu cuenta</h3>\n    </div>\n    <span class=\"section-mark\"><i class=\"pi pi-id-card\"></i></span>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon\"><i class=\"pi pi-hashtag\"></i></span>\n    <div>\n      <small>ID de usuario</small>\n      <strong class=\"profile-id\">{{ user().id }}</strong>\n    </div>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon account-detail-icon--ochre\">\n      <i class=\"pi pi-users\"></i>\n    </span>\n    <div>\n      <small>Roles</small>\n      <span class=\"role-list\">\n        @for (role of user().roles; track role) {\n          <span class=\"role-pill\">{{ role }}</span>\n        }\n      </span>\n    </div>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon account-detail-icon--lavender\">\n      <i class=\"pi pi-calendar\"></i>\n    </span>\n    <div>\n      <small>Miembro desde</small>\n      <strong>{{ user().createdAt | date: \"d MMMM y\" }}</strong>\n    </div>\n  </div>\n\n  <div class=\"account-detail\">\n    <span class=\"account-detail-icon\"><i class=\"pi pi-sync\"></i></span>\n    <div>\n      <small>\u00DAltima actualizaci\u00F3n</small>\n      <strong>{{ user().updatedAt | date: \"d MMM y, HH:mm\" }}</strong>\n    </div>\n  </div>\n</section>\n" }]
        }], propDecorators: { user: [{ type: i0.Input, args: [{ isSignal: true, alias: "user", required: true }] }] } });

/** Tarjeta de identidad y edición de los datos personales del perfil. */
class ProfileIdentityCardComponent {
    notifications = inject(NotificationService);
    user = input.required(...(ngDevMode ? [{ debugName: "user" }] : /* istanbul ignore next */ []));
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    save = output();
    fullName = "";
    email = "";
    ngOnInit() {
        this.fullName = this.user().fullName;
        this.email = this.user().email;
    }
    submit() {
        const fullName = this.fullName.trim();
        const email = this.email.trim().toLowerCase();
        if (fullName.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            this.notifications.warn("Revisa tus datos", "Escribe tu nombre y un correo electrónico válido.");
            return;
        }
        this.save.emit({ fullName, email });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileIdentityCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: ProfileIdentityCardComponent, isStandalone: true, selector: "app-profile-identity-card", inputs: { user: { classPropertyName: "user", publicName: "user", isSignal: true, isRequired: true, transformFunction: null }, saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { save: "save" }, ngImport: i0, template: "<section class=\"panel profile-card\">\n  <div class=\"profile-hero\">\n    <span class=\"profile-avatar\">\n      {{ user().fullName.charAt(0).toUpperCase() }}\n    </span>\n    <div class=\"profile-identity\">\n      <span class=\"eyebrow\">CUENTA PERSONAL</span>\n      <h2>{{ user().fullName }}</h2>\n      <p>{{ user().email }}</p>\n    </div>\n    <span class=\"profile-verified\">\n      <i class=\"pi pi-check-circle\"></i>\n      Activa\n    </span>\n  </div>\n\n  <form (ngSubmit)=\"submit()\" class=\"profile-form\">\n    <div class=\"section-heading\">\n      <div>\n        <h3>Informaci\u00F3n personal</h3>\n        <p>Estos datos se usan en tu cuenta y tus registros.</p>\n      </div>\n      <span class=\"section-mark\"><i class=\"pi pi-user-edit\"></i></span>\n    </div>\n\n    <label class=\"form-field\">\n      <span>Nombre completo <b>*</b></span>\n      <input\n        [(ngModel)]=\"fullName\"\n        name=\"fullName\"\n        autocomplete=\"name\"\n        required\n        minlength=\"2\"\n        maxlength=\"100\"\n      />\n    </label>\n\n    <label class=\"form-field profile-field-spaced\">\n      <span>Correo electr\u00F3nico <b>*</b></span>\n      <input\n        [(ngModel)]=\"email\"\n        name=\"email\"\n        type=\"email\"\n        autocomplete=\"email\"\n        required\n        maxlength=\"254\"\n      />\n    </label>\n\n    <div class=\"profile-form-footer\">\n      <span><i class=\"pi pi-info-circle\"></i> Guarda para aplicar los cambios.</span>\n      <button class=\"button button-primary\" [disabled]=\"saving()\">\n        <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-check'\"></i>\n        {{ saving() ? \"Guardando\u2026\" : \"Guardar cambios\" }}\n      </button>\n    </div>\n  </form>\n</section>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MinLengthValidator, selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]", inputs: ["minlength"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileIdentityCardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile-identity-card", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"panel profile-card\">\n  <div class=\"profile-hero\">\n    <span class=\"profile-avatar\">\n      {{ user().fullName.charAt(0).toUpperCase() }}\n    </span>\n    <div class=\"profile-identity\">\n      <span class=\"eyebrow\">CUENTA PERSONAL</span>\n      <h2>{{ user().fullName }}</h2>\n      <p>{{ user().email }}</p>\n    </div>\n    <span class=\"profile-verified\">\n      <i class=\"pi pi-check-circle\"></i>\n      Activa\n    </span>\n  </div>\n\n  <form (ngSubmit)=\"submit()\" class=\"profile-form\">\n    <div class=\"section-heading\">\n      <div>\n        <h3>Informaci\u00F3n personal</h3>\n        <p>Estos datos se usan en tu cuenta y tus registros.</p>\n      </div>\n      <span class=\"section-mark\"><i class=\"pi pi-user-edit\"></i></span>\n    </div>\n\n    <label class=\"form-field\">\n      <span>Nombre completo <b>*</b></span>\n      <input\n        [(ngModel)]=\"fullName\"\n        name=\"fullName\"\n        autocomplete=\"name\"\n        required\n        minlength=\"2\"\n        maxlength=\"100\"\n      />\n    </label>\n\n    <label class=\"form-field profile-field-spaced\">\n      <span>Correo electr\u00F3nico <b>*</b></span>\n      <input\n        [(ngModel)]=\"email\"\n        name=\"email\"\n        type=\"email\"\n        autocomplete=\"email\"\n        required\n        maxlength=\"254\"\n      />\n    </label>\n\n    <div class=\"profile-form-footer\">\n      <span><i class=\"pi pi-info-circle\"></i> Guarda para aplicar los cambios.</span>\n      <button class=\"button button-primary\" [disabled]=\"saving()\">\n        <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-check'\"></i>\n        {{ saving() ? \"Guardando\u2026\" : \"Guardar cambios\" }}\n      </button>\n    </div>\n  </form>\n</section>\n" }]
        }], propDecorators: { user: [{ type: i0.Input, args: [{ isSignal: true, alias: "user", required: true }] }], saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], save: [{ type: i0.Output, args: ["save"] }] } });

/** Diálogo de cambio de contraseña; valida y delega el envío al perfil. */
class ProfilePasswordDialogComponent {
    notifications = inject(NotificationService);
    host = inject(ElementRef);
    saving = input(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    submitChange = output();
    close = output();
    currentPassword = "";
    newPassword = "";
    confirmPassword = "";
    ngAfterViewInit() {
        this.host.nativeElement.querySelector("input")?.focus();
    }
    onEscape() {
        if (!this.saving())
            this.close.emit();
    }
    submit() {
        if (!this.currentPassword || !this.newPassword) {
            this.notifications.warn("Completa los campos", "Todos los campos son obligatorios.");
            return;
        }
        if (this.newPassword.length < 6) {
            this.notifications.warn("Contraseña muy corta", "Usa al menos seis caracteres.");
            return;
        }
        if (this.newPassword !== this.confirmPassword) {
            this.notifications.warn("Las contraseñas no coinciden", "Confirma la contraseña nueva correctamente.");
            return;
        }
        this.submitChange.emit({
            currentPassword: this.currentPassword,
            newPassword: this.newPassword,
        });
    }
    clear() {
        this.currentPassword = "";
        this.newPassword = "";
        this.confirmPassword = "";
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfilePasswordDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: ProfilePasswordDialogComponent, isStandalone: true, selector: "app-profile-password-dialog", inputs: { saving: { classPropertyName: "saving", publicName: "saving", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { submitChange: "submitChange", close: "close" }, host: { listeners: { "document:keydown.escape": "onEscape()" } }, ngImport: i0, template: "  <div class=\"dialog-backdrop\" (click)=\"close.emit()\">\n    <section\n      class=\"form-dialog form-dialog--narrow\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"password-dialog-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">PROTECCI\u00D3N DE LA CUENTA</p>\n          <h2 id=\"password-dialog-title\">Cambiar contrase\u00F1a</h2>\n        </div>\n        <button class=\"icon-button\" (click)=\"close.emit()\" aria-label=\"Cerrar\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <form (ngSubmit)=\"submit()\" class=\"dialog-form\">\n        <label class=\"form-field\">\n          <span>Contrase\u00F1a actual <b>*</b></span>\n          <input\n            [(ngModel)]=\"currentPassword\"\n            name=\"currentPassword\"\n            type=\"password\"\n            autocomplete=\"current-password\"\n            required\n            maxlength=\"128\"\n          />\n        </label>\n        <label class=\"form-field profile-field-spaced\">\n          <span>Nueva contrase\u00F1a <b>*</b></span>\n          <input\n            [(ngModel)]=\"newPassword\"\n            name=\"newPassword\"\n            type=\"password\"\n            autocomplete=\"new-password\"\n            required\n            minlength=\"6\"\n            maxlength=\"128\"\n          />\n        </label>\n        <label class=\"form-field profile-field-spaced\">\n          <span>Confirmar nueva contrase\u00F1a <b>*</b></span>\n          <input\n            [(ngModel)]=\"confirmPassword\"\n            name=\"confirmPassword\"\n            type=\"password\"\n            autocomplete=\"new-password\"\n            required\n            minlength=\"6\"\n            maxlength=\"128\"\n          />\n        </label>\n\n        <div class=\"dialog-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"close.emit()\">\n            Cancelar\n          </button>\n          <button class=\"button button-primary\" [disabled]=\"saving()\">\n            <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-lock'\"></i>\n            {{ saving() ? \"Actualizando\u2026\" : \"Actualizar contrase\u00F1a\" }}\n          </button>\n        </div>\n      </form>\n    </section>\n  </div>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MinLengthValidator, selector: "[minlength][formControlName],[minlength][formControl],[minlength][ngModel]", inputs: ["minlength"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfilePasswordDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile-password-dialog", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "  <div class=\"dialog-backdrop\" (click)=\"close.emit()\">\n    <section\n      class=\"form-dialog form-dialog--narrow\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"password-dialog-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">PROTECCI\u00D3N DE LA CUENTA</p>\n          <h2 id=\"password-dialog-title\">Cambiar contrase\u00F1a</h2>\n        </div>\n        <button class=\"icon-button\" (click)=\"close.emit()\" aria-label=\"Cerrar\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <form (ngSubmit)=\"submit()\" class=\"dialog-form\">\n        <label class=\"form-field\">\n          <span>Contrase\u00F1a actual <b>*</b></span>\n          <input\n            [(ngModel)]=\"currentPassword\"\n            name=\"currentPassword\"\n            type=\"password\"\n            autocomplete=\"current-password\"\n            required\n            maxlength=\"128\"\n          />\n        </label>\n        <label class=\"form-field profile-field-spaced\">\n          <span>Nueva contrase\u00F1a <b>*</b></span>\n          <input\n            [(ngModel)]=\"newPassword\"\n            name=\"newPassword\"\n            type=\"password\"\n            autocomplete=\"new-password\"\n            required\n            minlength=\"6\"\n            maxlength=\"128\"\n          />\n        </label>\n        <label class=\"form-field profile-field-spaced\">\n          <span>Confirmar nueva contrase\u00F1a <b>*</b></span>\n          <input\n            [(ngModel)]=\"confirmPassword\"\n            name=\"confirmPassword\"\n            type=\"password\"\n            autocomplete=\"new-password\"\n            required\n            minlength=\"6\"\n            maxlength=\"128\"\n          />\n        </label>\n\n        <div class=\"dialog-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"close.emit()\">\n            Cancelar\n          </button>\n          <button class=\"button button-primary\" [disabled]=\"saving()\">\n            <i [class]=\"saving() ? 'pi pi-spin pi-spinner' : 'pi pi-lock'\"></i>\n            {{ saving() ? \"Actualizando\u2026\" : \"Actualizar contrase\u00F1a\" }}\n          </button>\n        </div>\n      </form>\n    </section>\n  </div>\n" }]
        }], propDecorators: { saving: [{ type: i0.Input, args: [{ isSignal: true, alias: "saving", required: false }] }], submitChange: [{ type: i0.Output, args: ["submitChange"] }], close: [{ type: i0.Output, args: ["close"] }], onEscape: [{
                type: HostListener,
                args: ["document:keydown.escape"]
            }] } });

/** Plan actual, uso de límites, catálogo y datos de pago para el titular. */
class ProfilePlanCardComponent {
    limits = inject(LimitsService);
    billing = inject(BillingService);
    notifications = inject(NotificationService);
    payingPlan = signal(null, ...(ngDevMode ? [{ debugName: "payingPlan" }] : /* istanbul ignore next */ []));
    paymentInstructions = signal(null, ...(ngDevMode ? [{ debugName: "paymentInstructions" }] : /* istanbul ignore next */ []));
    paymentLoading = signal(false, ...(ngDevMode ? [{ debugName: "paymentLoading" }] : /* istanbul ignore next */ []));
    limitLabels = {
        employees: "Empleados",
        products: "Productos",
        contacts: "Contactos",
        customers: "Clientes",
        plans: "Planes",
        tables: "Mesas",
        apiKeys: "API keys",
        notifications: "Notificaciones",
    };
    featureLabels = {
        productPhotos: "Fotos por producto",
        productsWithImages: "Productos con fotos",
        maxImageBytes: "Peso máximo de imagen",
    };
    limitKeys(usage) {
        return Object.keys(usage.limits);
    }
    limitLabel(key) {
        return this.limitLabels[key] ?? key;
    }
    usagePercent(status) {
        return status.max > 0 ? Math.min(100, Math.round((status.used / status.max) * 100)) : 0;
    }
    catalogSummary(plan) {
        const limits = Object.entries(plan.limits)
            .map(([key, config]) => `${this.limitLabel(key)}: ${config.max}${config.period === "month" ? "/mes" : ""}`);
        const features = Object.entries(plan.features ?? {})
            .filter(([key, value]) => this.featureLabels[key] && (typeof value === "number" || typeof value === "boolean"))
            .map(([key, value]) => {
            if (key === "maxImageBytes" && typeof value === "number") {
                return `${this.featureLabels[key]}: ${Math.round(value / (1024 * 1024))} MB`;
            }
            return `${this.featureLabels[key]}: ${typeof value === "boolean" ? (value ? "Sí" : "No") : value}`;
        });
        return [...limits, ...features].join(" · ");
    }
    openPayDialog(plan) {
        this.payingPlan.set(plan);
        this.paymentInstructions.set(null);
        this.paymentLoading.set(true);
        this.billing.instructions().subscribe({
            next: (instructions) => {
                this.paymentInstructions.set(instructions);
                this.paymentLoading.set(false);
            },
            error: () => {
                this.paymentLoading.set(false);
                this.payingPlan.set(null);
                this.notifications.error("No se pudo cargar el pago", "Intenta nuevamente.");
            },
        });
    }
    closePayDialog() {
        this.payingPlan.set(null);
        this.paymentInstructions.set(null);
        this.paymentLoading.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfilePlanCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ProfilePlanCardComponent, isStandalone: true, selector: "app-profile-plan-card", ngImport: i0, template: "<section class=\"panel plan-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">SUSCRIPCI\u00D3N</p>\n      <h3>Plan y l\u00EDmites</h3>\n      <p>Uso actual de tu empresa y planes disponibles.</p>\n    </div>\n    <span class=\"section-mark\"><i class=\"pi pi-chart-pie\"></i></span>\n  </div>\n\n  @if (limits.usage(); as usage) {\n    <div class=\"plan-summary\">\n      <div class=\"plan-summary-item\">\n        <small>Plan actual</small>\n        <strong>{{ usage.plan.name }}</strong>\n      </div>\n      <div class=\"plan-summary-item\">\n        <small>Precio</small>\n        <strong>{{ usage.plan.price === 0 ? \"Gratis\" : (usage.plan.price | currency: usage.plan.currency) }}</strong>\n      </div>\n      <div class=\"plan-summary-item\">\n        <small>Periodo</small>\n        <strong>{{ usage.period }}</strong>\n      </div>\n    </div>\n\n    <div class=\"plan-usage-list\">\n      @for (key of limitKeys(usage); track key) {\n        @let status = usage.limits[key];\n        <div class=\"plan-usage-row\">\n          <div class=\"plan-usage-head\">\n            <span>{{ limitLabel(key) }}</span>\n            <strong>{{ status.used }}/{{ status.max }}</strong>\n          </div>\n          <div class=\"plan-usage-bar\">\n            <span\n              [style.width.%]=\"usagePercent(status)\"\n              [class.plan-usage-bar--full]=\"status.remaining === 0\"\n            ></span>\n          </div>\n          <small>{{ status.period === \"month\" ? \"Se reinicia cada mes\" : \"L\u00EDmite total de la cuenta\" }}</small>\n        </div>\n      }\n    </div>\n\n    @if (limits.plans().length) {\n      <div class=\"plan-catalog\">\n        <p class=\"eyebrow\">PLANES DISPONIBLES</p>\n        @for (plan of limits.plans(); track plan.code) {\n          <div\n            class=\"plan-catalog-row\"\n            [class.plan-catalog-row--current]=\"plan.code === usage.plan.code\"\n          >\n            <div class=\"plan-catalog-info\">\n              <div class=\"plan-catalog-title\">\n                <strong>{{ plan.name }}</strong>\n                @if (plan.code === usage.plan.code) {\n                  <span class=\"plan-current-pill\">Actual</span>\n                } @else if (plan.available === false) {\n                  <span class=\"plan-soon-pill\">Pr\u00F3ximamente</span>\n                }\n              </div>\n              @if (plan.description) {\n                <small class=\"plan-catalog-description\">{{ plan.description }}</small>\n              }\n              <small>{{ catalogSummary(plan) }}</small>\n            </div>\n            <span class=\"plan-catalog-price\">{{ plan.price === 0 ? \"Gratis\" : (plan.price | currency: plan.currency) }}</span>\n            @if (plan.code !== usage.plan.code && plan.price > 0) {\n              <button type=\"button\" class=\"button button-secondary button-small plan-pay-button\" (click)=\"openPayDialog(plan)\">\n                <i class=\"pi pi-credit-card\"></i>\n                Pagar\n              </button>\n            }\n          </div>\n        }\n        <p class=\"plan-note\">\n          <i class=\"pi pi-info-circle\"></i>\n          Selecciona Pagar para ver los datos de consignaci\u00F3n de los planes de pago.\n        </p>\n      </div>\n    }\n  } @else {\n    <p class=\"plan-usage-empty\">No pudimos cargar el uso de tu plan.</p>\n  }\n</section>\n\n@if (payingPlan(); as plan) {\n  <div class=\"dialog-backdrop\" (click)=\"closePayDialog()\">\n    <section\n      class=\"form-dialog form-dialog--narrow\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"plan-payment-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <header class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">PAGO DE PLAN</p>\n          <h2 id=\"plan-payment-title\">Pagar {{ plan.name }}</h2>\n        </div>\n        <button type=\"button\" class=\"icon-button\" aria-label=\"Cerrar\" (click)=\"closePayDialog()\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </header>\n\n      <div class=\"dialog-form\">\n        <div class=\"plan-payment-summary\">\n          <small>Total mensual</small>\n          <strong>{{ plan.price | currency: plan.currency }}</strong>\n        </div>\n\n        @if (paymentLoading()) {\n          <div class=\"loading-panel\" role=\"status\" aria-live=\"polite\">\n            <i class=\"pi pi-spin pi-spinner\"></i>\n            <span>Cargando datos de pago\u2026</span>\n          </div>\n        } @else {\n          @if (paymentInstructions(); as info) {\n            <div class=\"plan-payment-instructions\">\n              @if (info.configured) {\n                <p>Haz una consignaci\u00F3n por <strong>{{ info.providerLabel }}</strong> a este n\u00FAmero:</p>\n                <div class=\"plan-payment-phone\">{{ info.phone }}</div>\n                <p>En la descripci\u00F3n escribe:</p>\n                <div class=\"plan-payment-reference\">{{ info.reference }}</div>\n                <p class=\"plan-payment-hint\">Usa exactamente esa referencia para identificar tu pago.</p>\n              } @else {\n                <p class=\"plan-payment-hint\">{{ info.instructions }}</p>\n              }\n            </div>\n          }\n        }\n\n        <div class=\"dialog-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"closePayDialog()\">Cerrar</button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "pipe", type: i1$2.CurrencyPipe, name: "currency" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfilePlanCardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile-plan-card", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"panel plan-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">SUSCRIPCI\u00D3N</p>\n      <h3>Plan y l\u00EDmites</h3>\n      <p>Uso actual de tu empresa y planes disponibles.</p>\n    </div>\n    <span class=\"section-mark\"><i class=\"pi pi-chart-pie\"></i></span>\n  </div>\n\n  @if (limits.usage(); as usage) {\n    <div class=\"plan-summary\">\n      <div class=\"plan-summary-item\">\n        <small>Plan actual</small>\n        <strong>{{ usage.plan.name }}</strong>\n      </div>\n      <div class=\"plan-summary-item\">\n        <small>Precio</small>\n        <strong>{{ usage.plan.price === 0 ? \"Gratis\" : (usage.plan.price | currency: usage.plan.currency) }}</strong>\n      </div>\n      <div class=\"plan-summary-item\">\n        <small>Periodo</small>\n        <strong>{{ usage.period }}</strong>\n      </div>\n    </div>\n\n    <div class=\"plan-usage-list\">\n      @for (key of limitKeys(usage); track key) {\n        @let status = usage.limits[key];\n        <div class=\"plan-usage-row\">\n          <div class=\"plan-usage-head\">\n            <span>{{ limitLabel(key) }}</span>\n            <strong>{{ status.used }}/{{ status.max }}</strong>\n          </div>\n          <div class=\"plan-usage-bar\">\n            <span\n              [style.width.%]=\"usagePercent(status)\"\n              [class.plan-usage-bar--full]=\"status.remaining === 0\"\n            ></span>\n          </div>\n          <small>{{ status.period === \"month\" ? \"Se reinicia cada mes\" : \"L\u00EDmite total de la cuenta\" }}</small>\n        </div>\n      }\n    </div>\n\n    @if (limits.plans().length) {\n      <div class=\"plan-catalog\">\n        <p class=\"eyebrow\">PLANES DISPONIBLES</p>\n        @for (plan of limits.plans(); track plan.code) {\n          <div\n            class=\"plan-catalog-row\"\n            [class.plan-catalog-row--current]=\"plan.code === usage.plan.code\"\n          >\n            <div class=\"plan-catalog-info\">\n              <div class=\"plan-catalog-title\">\n                <strong>{{ plan.name }}</strong>\n                @if (plan.code === usage.plan.code) {\n                  <span class=\"plan-current-pill\">Actual</span>\n                } @else if (plan.available === false) {\n                  <span class=\"plan-soon-pill\">Pr\u00F3ximamente</span>\n                }\n              </div>\n              @if (plan.description) {\n                <small class=\"plan-catalog-description\">{{ plan.description }}</small>\n              }\n              <small>{{ catalogSummary(plan) }}</small>\n            </div>\n            <span class=\"plan-catalog-price\">{{ plan.price === 0 ? \"Gratis\" : (plan.price | currency: plan.currency) }}</span>\n            @if (plan.code !== usage.plan.code && plan.price > 0) {\n              <button type=\"button\" class=\"button button-secondary button-small plan-pay-button\" (click)=\"openPayDialog(plan)\">\n                <i class=\"pi pi-credit-card\"></i>\n                Pagar\n              </button>\n            }\n          </div>\n        }\n        <p class=\"plan-note\">\n          <i class=\"pi pi-info-circle\"></i>\n          Selecciona Pagar para ver los datos de consignaci\u00F3n de los planes de pago.\n        </p>\n      </div>\n    }\n  } @else {\n    <p class=\"plan-usage-empty\">No pudimos cargar el uso de tu plan.</p>\n  }\n</section>\n\n@if (payingPlan(); as plan) {\n  <div class=\"dialog-backdrop\" (click)=\"closePayDialog()\">\n    <section\n      class=\"form-dialog form-dialog--narrow\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"plan-payment-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <header class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">PAGO DE PLAN</p>\n          <h2 id=\"plan-payment-title\">Pagar {{ plan.name }}</h2>\n        </div>\n        <button type=\"button\" class=\"icon-button\" aria-label=\"Cerrar\" (click)=\"closePayDialog()\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </header>\n\n      <div class=\"dialog-form\">\n        <div class=\"plan-payment-summary\">\n          <small>Total mensual</small>\n          <strong>{{ plan.price | currency: plan.currency }}</strong>\n        </div>\n\n        @if (paymentLoading()) {\n          <div class=\"loading-panel\" role=\"status\" aria-live=\"polite\">\n            <i class=\"pi pi-spin pi-spinner\"></i>\n            <span>Cargando datos de pago\u2026</span>\n          </div>\n        } @else {\n          @if (paymentInstructions(); as info) {\n            <div class=\"plan-payment-instructions\">\n              @if (info.configured) {\n                <p>Haz una consignaci\u00F3n por <strong>{{ info.providerLabel }}</strong> a este n\u00FAmero:</p>\n                <div class=\"plan-payment-phone\">{{ info.phone }}</div>\n                <p>En la descripci\u00F3n escribe:</p>\n                <div class=\"plan-payment-reference\">{{ info.reference }}</div>\n                <p class=\"plan-payment-hint\">Usa exactamente esa referencia para identificar tu pago.</p>\n              } @else {\n                <p class=\"plan-payment-hint\">{{ info.instructions }}</p>\n              }\n            </div>\n          }\n        }\n\n        <div class=\"dialog-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"closePayDialog()\">Cerrar</button>\n        </div>\n      </div>\n    </section>\n  </div>\n}\n" }]
        }] });

const PAGE_SIZE = 5;
const STATUS_LABELS = {
    pending: "Pendiente",
    paid: "Pagado",
    failed: "Fallido",
    cancelled: "Cancelado",
};
/** Historial de pagos/facturas del titular de la empresa. */
class ProfilePaymentsCardComponent {
    pageSize = PAGE_SIZE;
    billing = inject(BillingService);
    payments = signal([], ...(ngDevMode ? [{ debugName: "payments" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    errorMessage = signal("", ...(ngDevMode ? [{ debugName: "errorMessage" }] : /* istanbul ignore next */ []));
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.errorMessage.set("");
        this.billing.listMine({ page: this.page(), limit: PAGE_SIZE }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.payments.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? response.data?.length ?? 0);
                this.pageCount.set(totalPages);
                this.loading.set(false);
            },
            error: (error) => {
                this.loading.set(false);
                this.errorMessage.set(error?.error?.message || "No se pudieron cargar los pagos.");
            },
        });
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    planLabel(payment) {
        return payment.planName || payment.planCode || "—";
    }
    statusLabel(status) {
        return STATUS_LABELS[status] ?? status;
    }
    formatMoney(value, currency = "COP") {
        if (currency === "COP")
            return formatCurrency(value);
        return new Intl.NumberFormat("es-CO", { style: "currency", currency }).format(Number(value) || 0);
    }
    formatDate(value) {
        if (!value)
            return "—";
        return new Date(value).toLocaleDateString("es-CO", { day: "2-digit", month: "short", year: "numeric" });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfilePaymentsCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ProfilePaymentsCardComponent, isStandalone: true, selector: "app-profile-payments-card", ngImport: i0, template: "<section class=\"panel profile-payments-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">FACTURACI\u00D3N</p>\n      <h3>Mis pagos</h3>\n      <p>Historial de pagos registrados para tu empresa.</p>\n    </div>\n    <div class=\"section-heading-actions\">\n      <button type=\"button\" class=\"icon-button\" title=\"Actualizar pagos\" aria-label=\"Actualizar pagos\" (click)=\"load()\">\n        <i class=\"pi pi-refresh\"></i>\n      </button>\n      <span class=\"section-mark\"><i class=\"pi pi-wallet\"></i></span>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\" aria-live=\"polite\">\n      <i class=\"pi pi-spin pi-spinner\"></i>\n      <span>Cargando pagos\u2026</span>\n    </div>\n  } @else if (errorMessage()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No pudimos cargar tus pagos</strong>\n      <p>{{ errorMessage() }}</p>\n      <button type=\"button\" class=\"button button-secondary button-small\" (click)=\"load()\">Reintentar</button>\n    </div>\n  } @else if (payments().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">FECHA</th>\n            <th scope=\"col\">PLAN</th>\n            <th scope=\"col\">PERIODO</th>\n            <th scope=\"col\">MONTO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">REFERENCIA</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (payment of payments(); track payment.id || payment._id) {\n            <tr>\n              <td data-label=\"Fecha\">{{ formatDate(payment.paidAt || payment.createdAt) }}</td>\n              <td data-label=\"Plan\"><strong>{{ planLabel(payment) }}</strong></td>\n              <td data-label=\"Periodo\">{{ payment.period || \"\u2014\" }}</td>\n              <td data-label=\"Monto\"><strong>{{ formatMoney(payment.amount, payment.currency) }}</strong></td>\n              <td data-label=\"Estado\">\n                <span class=\"payment-status payment-status--{{ payment.status }}\">{{ statusLabel(payment.status) }}</span>\n              </td>\n              <td data-label=\"Referencia\">{{ payment.reference || \"\u2014\" }}</td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    @if (pageCount() > 1) {\n      <app-pagination\n        [page]=\"page()\"\n        [pageSize]=\"pageSize\"\n        [totalItems]=\"total()\"\n        (pageChange)=\"goToPage($event)\"\n      />\n    }\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-credit-card\"></i></span>\n      <strong>A\u00FAn no hay pagos registrados</strong>\n      <p>Cuando se registre un pago de tu plan aparecer\u00E1 aqu\u00ED.</p>\n    </div>\n  }\n</section>\n", dependencies: [{ kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfilePaymentsCardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile-payments-card", standalone: true, imports: [PaginationComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"panel profile-payments-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">FACTURACI\u00D3N</p>\n      <h3>Mis pagos</h3>\n      <p>Historial de pagos registrados para tu empresa.</p>\n    </div>\n    <div class=\"section-heading-actions\">\n      <button type=\"button\" class=\"icon-button\" title=\"Actualizar pagos\" aria-label=\"Actualizar pagos\" (click)=\"load()\">\n        <i class=\"pi pi-refresh\"></i>\n      </button>\n      <span class=\"section-mark\"><i class=\"pi pi-wallet\"></i></span>\n    </div>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\" aria-live=\"polite\">\n      <i class=\"pi pi-spin pi-spinner\"></i>\n      <span>Cargando pagos\u2026</span>\n    </div>\n  } @else if (errorMessage()) {\n    <div class=\"empty-state\" role=\"alert\">\n      <span class=\"empty-icon\"><i class=\"pi pi-exclamation-circle\"></i></span>\n      <strong>No pudimos cargar tus pagos</strong>\n      <p>{{ errorMessage() }}</p>\n      <button type=\"button\" class=\"button button-secondary button-small\" (click)=\"load()\">Reintentar</button>\n    </div>\n  } @else if (payments().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th scope=\"col\">FECHA</th>\n            <th scope=\"col\">PLAN</th>\n            <th scope=\"col\">PERIODO</th>\n            <th scope=\"col\">MONTO</th>\n            <th scope=\"col\">ESTADO</th>\n            <th scope=\"col\">REFERENCIA</th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (payment of payments(); track payment.id || payment._id) {\n            <tr>\n              <td data-label=\"Fecha\">{{ formatDate(payment.paidAt || payment.createdAt) }}</td>\n              <td data-label=\"Plan\"><strong>{{ planLabel(payment) }}</strong></td>\n              <td data-label=\"Periodo\">{{ payment.period || \"\u2014\" }}</td>\n              <td data-label=\"Monto\"><strong>{{ formatMoney(payment.amount, payment.currency) }}</strong></td>\n              <td data-label=\"Estado\">\n                <span class=\"payment-status payment-status--{{ payment.status }}\">{{ statusLabel(payment.status) }}</span>\n              </td>\n              <td data-label=\"Referencia\">{{ payment.reference || \"\u2014\" }}</td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    @if (pageCount() > 1) {\n      <app-pagination\n        [page]=\"page()\"\n        [pageSize]=\"pageSize\"\n        [totalItems]=\"total()\"\n        (pageChange)=\"goToPage($event)\"\n      />\n    }\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-credit-card\"></i></span>\n      <strong>A\u00FAn no hay pagos registrados</strong>\n      <p>Cuando se registre un pago de tu plan aparecer\u00E1 aqu\u00ED.</p>\n    </div>\n  }\n</section>\n" }]
        }] });

/** Estado de seguridad de la cuenta y acceso al cambio de contraseña. */
class ProfileSecurityCardComponent {
    security = input.required(...(ngDevMode ? [{ debugName: "security" }] : /* istanbul ignore next */ []));
    changePassword = output();
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileSecurityCardComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: ProfileSecurityCardComponent, isStandalone: true, selector: "app-profile-security-card", inputs: { security: { classPropertyName: "security", publicName: "security", isSignal: true, isRequired: true, transformFunction: null } }, outputs: { changePassword: "changePassword" }, ngImport: i0, template: "<section class=\"panel security-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">PROTECCI\u00D3N DE LA CUENTA</p>\n      <h3>Seguridad</h3>\n      <p>Mant\u00E9n tu contrase\u00F1a privada y actualizada.</p>\n    </div>\n    <span class=\"section-mark section-mark--gold\">\n      <i class=\"pi pi-shield\"></i>\n    </span>\n  </div>\n  <div class=\"security-details\">\n    <div class=\"security-detail\">\n      <small>\u00DAltimo acceso</small>\n      <strong>\n        {{ security().lastLoginAt ? (security().lastLoginAt | date: \"d MMM y, HH:mm\") : \"Sin registros\" }}\n      </strong>\n    </div>\n    <div class=\"security-detail\">\n      <small>\u00DAltimo bloqueo</small>\n      <strong>\n        {{ security().lastLockedAt ? (security().lastLockedAt | date: \"d MMM y, HH:mm\") : \"Nunca\" }}\n      </strong>\n    </div>\n    <div class=\"security-detail\">\n      <small>Intentos fallidos actuales</small>\n      <strong [class.security-warning]=\"security().loginAttempts > 0\">\n        {{ security().loginAttempts }}\n      </strong>\n    </div>\n    <div class=\"security-detail\">\n      <small>Estado del acceso</small>\n      <strong [class.security-warning]=\"security().lockedUntil\">\n        {{ security().lockedUntil ? (\"Bloqueada hasta \" + (security().lockedUntil | date: \"d MMM y, HH:mm\")) : \"Sin bloqueo\" }}\n      </strong>\n    </div>\n  </div>\n  <div class=\"password-row\">\n    <span class=\"password-icon\"><i class=\"pi pi-lock\"></i></span>\n    <div>\n      <strong>Contrase\u00F1a</strong>\n      <small>Actualiza tu contrase\u00F1a cuando lo necesites.</small>\n    </div>\n    <button\n      class=\"button button-secondary\"\n      type=\"button\"\n      aria-haspopup=\"dialog\"\n      (click)=\"changePassword.emit()\"\n    >\n      Cambiar contrase\u00F1a\n      <i class=\"pi pi-arrow-right\"></i>\n    </button>\n  </div>\n</section>\n", dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileSecurityCardComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile-security-card", standalone: true, imports: [CommonModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"panel security-card\">\n  <div class=\"section-heading\">\n    <div>\n      <p class=\"eyebrow\">PROTECCI\u00D3N DE LA CUENTA</p>\n      <h3>Seguridad</h3>\n      <p>Mant\u00E9n tu contrase\u00F1a privada y actualizada.</p>\n    </div>\n    <span class=\"section-mark section-mark--gold\">\n      <i class=\"pi pi-shield\"></i>\n    </span>\n  </div>\n  <div class=\"security-details\">\n    <div class=\"security-detail\">\n      <small>\u00DAltimo acceso</small>\n      <strong>\n        {{ security().lastLoginAt ? (security().lastLoginAt | date: \"d MMM y, HH:mm\") : \"Sin registros\" }}\n      </strong>\n    </div>\n    <div class=\"security-detail\">\n      <small>\u00DAltimo bloqueo</small>\n      <strong>\n        {{ security().lastLockedAt ? (security().lastLockedAt | date: \"d MMM y, HH:mm\") : \"Nunca\" }}\n      </strong>\n    </div>\n    <div class=\"security-detail\">\n      <small>Intentos fallidos actuales</small>\n      <strong [class.security-warning]=\"security().loginAttempts > 0\">\n        {{ security().loginAttempts }}\n      </strong>\n    </div>\n    <div class=\"security-detail\">\n      <small>Estado del acceso</small>\n      <strong [class.security-warning]=\"security().lockedUntil\">\n        {{ security().lockedUntil ? (\"Bloqueada hasta \" + (security().lockedUntil | date: \"d MMM y, HH:mm\")) : \"Sin bloqueo\" }}\n      </strong>\n    </div>\n  </div>\n  <div class=\"password-row\">\n    <span class=\"password-icon\"><i class=\"pi pi-lock\"></i></span>\n    <div>\n      <strong>Contrase\u00F1a</strong>\n      <small>Actualiza tu contrase\u00F1a cuando lo necesites.</small>\n    </div>\n    <button\n      class=\"button button-secondary\"\n      type=\"button\"\n      aria-haspopup=\"dialog\"\n      (click)=\"changePassword.emit()\"\n    >\n      Cambiar contrase\u00F1a\n      <i class=\"pi pi-arrow-right\"></i>\n    </button>\n  </div>\n</section>\n" }]
        }], propDecorators: { security: [{ type: i0.Input, args: [{ isSignal: true, alias: "security", required: true }] }], changePassword: [{ type: i0.Output, args: ["changePassword"] }] } });

class ProfileComponent {
    api = inject(ApiService);
    notifications = inject(NotificationService);
    authStore = inject(AuthStore);
    limits = inject(LimitsService);
    profile = signal(null, ...(ngDevMode ? [{ debugName: "profile" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    savingProfile = signal(false, ...(ngDevMode ? [{ debugName: "savingProfile" }] : /* istanbul ignore next */ []));
    savingBusinessProfile = signal(false, ...(ngDevMode ? [{ debugName: "savingBusinessProfile" }] : /* istanbul ignore next */ []));
    passwordDialogVisible = signal(false, ...(ngDevMode ? [{ debugName: "passwordDialogVisible" }] : /* istanbul ignore next */ []));
    savingPassword = signal(false, ...(ngDevMode ? [{ debugName: "savingPassword" }] : /* istanbul ignore next */ []));
    activeTab = signal("personal", ...(ngDevMode ? [{ debugName: "activeTab" }] : /* istanbul ignore next */ []));
    tabs = computed(() => {
        const tabs = [
            { id: "personal", label: "Datos personales", icon: "pi pi-user" },
        ];
        if (this.showBusinessSettings) {
            tabs.push({ id: "business", label: "Negocio", icon: "pi pi-building" });
        }
        if (this.showPlanSection) {
            tabs.push({ id: "plan", label: "Plan", icon: "pi pi-chart-pie" });
        }
        if (this.showPaymentsSection) {
            tabs.push({ id: "payments", label: "Pagos", icon: "pi pi-wallet" });
        }
        tabs.push({ id: "security", label: "Seguridad", icon: "pi pi-shield" });
        return tabs;
    }, ...(ngDevMode ? [{ debugName: "tabs" }] : /* istanbul ignore next */ []));
    /** Base del endpoint de perfil según el tipo de sesión (empresa o empleado). */
    get base() {
        return this.authStore.sessionType() === "employee" ? "/foundation/employees/profile" : "/foundation/users/profile";
    }
    get showBusinessSettings() {
        const profile = this.profile();
        return Boolean(profile?.companyName && profile.roles.includes("ADMIN"));
    }
    /** El plan es del tenant: solo lo ve el titular, no empleados ni superadmin. */
    get showPlanSection() {
        const roles = this.authStore.user()?.roles ?? [];
        return this.authStore.sessionType() !== "employee" && !roles.includes("SUPERADMIN");
    }
    /** Pagos del tenant: solo el ADMIN titular (la API responde 403 a otros roles). */
    get showPaymentsSection() {
        const roles = this.authStore.user()?.roles ?? [];
        return this.showPlanSection && roles.includes("ADMIN");
    }
    ngOnInit() {
        this.loadProfile();
        this.loadPlan();
    }
    loadPlan() {
        if (!this.showPlanSection)
            return;
        this.limits.load().subscribe({ error: () => undefined });
        this.limits.loadPlans().subscribe({ error: () => undefined });
    }
    loadProfile() {
        this.loading.set(true);
        this.api
            .get(this.base)
            .pipe(timeout(15000), finalize(() => this.loading.set(false)))
            .subscribe({
            next: (response) => {
                if (!response.data) {
                    this.profile.set(null);
                    return;
                }
                const profile = {
                    ...response.data,
                    // El perfil de empleado usa 'name'; el de empresa 'fullName'.
                    fullName: response.data.fullName ?? response.data.name ?? "",
                    security: {
                        loginAttempts: 0,
                        lastLockedAt: null,
                        lockedUntil: null,
                        lastLoginAt: null,
                        ...response.data.security,
                    },
                };
                this.profile.set(profile);
            },
            error: (error) => {
                this.profile.set(null);
                this.notifications.error("No se pudo cargar el perfil", error?.error?.message ?? error?.message ?? "Inténtalo nuevamente.");
            },
        });
    }
    saveProfile({ fullName, email }) {
        this.savingProfile.set(true);
        const body = this.authStore.sessionType() === "employee"
            ? { name: fullName, email }
            : { fullName, email };
        this.api.put(this.base, body).subscribe({
            next: (response) => {
                const current = this.profile();
                if (!current) {
                    this.savingProfile.set(false);
                    return;
                }
                const updatedProfile = {
                    ...current,
                    ...response.data,
                    fullName: response.data.fullName ?? response.data.name ?? current.fullName,
                };
                this.profile.set(updatedProfile);
                this.authStore.updateUser({
                    ...this.authStore.user(),
                    fullName: updatedProfile.fullName,
                    email: updatedProfile.email,
                });
                this.savingProfile.set(false);
                this.notifications.success("Perfil actualizado");
            },
            error: () => this.savingProfile.set(false),
        });
    }
    saveBusinessProfile(changes) {
        if (changes.companyName.length < 2) {
            this.notifications.warn("Revisa el nombre", "Escribe al menos dos caracteres para el negocio.");
            return;
        }
        this.savingBusinessProfile.set(true);
        this.api.put("/foundation/users/profile", changes).subscribe({
            next: (response) => {
                const currentProfile = this.profile();
                if (currentProfile)
                    this.profile.set({ ...currentProfile, ...response.data });
                const currentCompany = this.authStore.company();
                this.authStore.updateCompany({
                    ...(currentCompany ?? { id: currentProfile?.id ?? 0, name: changes.companyName }),
                    id: currentCompany?.id ?? currentProfile?.id ?? 0,
                    name: changes.companyName,
                    businessType: currentCompany?.businessType ?? "retail",
                    logoUrl: changes.logoUrl,
                    whatsapp: changes.whatsapp,
                    phone: changes.phone,
                    documentType: changes.documentType,
                    documentNumber: changes.documentNumber,
                    nitVerificationDigit: changes.nitVerificationDigit,
                    fiscalAddress: changes.fiscalAddress,
                    fiscalCity: changes.fiscalCity,
                    fiscalDepartment: changes.fiscalDepartment,
                    taxRegime: changes.taxRegime,
                    invoiceResolutionNumber: changes.invoiceResolutionNumber,
                    invoiceResolutionDate: changes.invoiceResolutionDate,
                    invoicePrefix: changes.invoicePrefix,
                    invoiceRangeFrom: changes.invoiceRangeFrom,
                    invoiceRangeTo: changes.invoiceRangeTo,
                    invoiceResolutionValidFrom: changes.invoiceResolutionValidFrom,
                    invoiceResolutionValidUntil: changes.invoiceResolutionValidUntil,
                });
                this.savingBusinessProfile.set(false);
                this.notifications.success("Negocio actualizado", "Los datos del negocio se guardaron correctamente.");
            },
            error: () => this.savingBusinessProfile.set(false),
        });
    }
    selectTab(tab) {
        this.activeTab.set(tab);
    }
    onTabKeydown(event, index) {
        if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key))
            return;
        event.preventDefault();
        const tabs = this.tabs();
        const last = tabs.length - 1;
        let next = index;
        if (event.key === "ArrowRight")
            next = index === last ? 0 : index + 1;
        if (event.key === "ArrowLeft")
            next = index === 0 ? last : index - 1;
        if (event.key === "Home")
            next = 0;
        if (event.key === "End")
            next = last;
        this.activeTab.set(tabs[next].id);
        requestAnimationFrame(() => {
            document.getElementById(`profile-tab-${tabs[next].id}`)?.focus();
        });
    }
    openPasswordDialog() {
        this.passwordDialogVisible.set(true);
    }
    changePassword({ currentPassword, newPassword }) {
        this.savingPassword.set(true);
        this.api
            .put(`${this.base}/password`, { currentPassword, newPassword })
            .subscribe({
            next: () => {
                this.savingPassword.set(false);
                this.passwordDialogVisible.set(false);
                this.notifications.success("Contraseña actualizada");
            },
            error: () => this.savingPassword.set(false),
        });
    }
    closePasswordDialog() {
        this.passwordDialogVisible.set(false);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ProfileComponent, isStandalone: true, selector: "app-profile", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">TU ESPACIO</p>\n    <h1>Mi perfil</h1>\n    <p class=\"heading-subtitle\">\n      Administra tus datos personales y la seguridad de tu cuenta.\n    </p>\n  </div>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel panel\">\n    <i class=\"pi pi-spin pi-spinner\"></i>\n    <span>Cargando perfil\u2026</span>\n  </div>\n} @else {\n  @if (profile(); as user) {\n    <div class=\"profile-grid\">\n      <div class=\"profile-main-column\">\n        <nav class=\"profile-tabs\" role=\"tablist\" aria-label=\"Secciones del perfil\">\n          @for (tab of tabs(); track tab.id; let i = $index) {\n            <button\n              class=\"profile-tab\"\n              type=\"button\"\n              role=\"tab\"\n              [id]=\"'profile-tab-' + tab.id\"\n              [attr.aria-selected]=\"activeTab() === tab.id\"\n              [attr.aria-controls]=\"'profile-panel-' + tab.id\"\n              [attr.tabindex]=\"activeTab() === tab.id ? 0 : -1\"\n              [class.profile-tab--active]=\"activeTab() === tab.id\"\n              (click)=\"selectTab(tab.id)\"\n              (keydown)=\"onTabKeydown($event, i)\"\n            >\n              <i [class]=\"tab.icon\" aria-hidden=\"true\"></i>\n              {{ tab.label }}\n            </button>\n          }\n        </nav>\n\n        <div\n          class=\"profile-tab-panel\"\n          role=\"tabpanel\"\n          id=\"profile-panel-personal\"\n          aria-labelledby=\"profile-tab-personal\"\n          [hidden]=\"activeTab() !== 'personal'\"\n        >\n          <app-profile-identity-card\n            [user]=\"user\"\n            [saving]=\"savingProfile()\"\n            (save)=\"saveProfile($event)\"\n          />\n        </div>\n\n        @if (showBusinessSettings && user.companyName && user.businessType) {\n          <div\n            class=\"profile-tab-panel\"\n            role=\"tabpanel\"\n            id=\"profile-panel-business\"\n            aria-labelledby=\"profile-tab-business\"\n            [hidden]=\"activeTab() !== 'business'\"\n          >\n            <app-business-profile-section\n              [companyName]=\"user.companyName\"\n              [logoUrl]=\"user.logoUrl ?? ''\"\n              [whatsapp]=\"user.whatsapp ?? ''\"\n              [phone]=\"user.phone ?? ''\"\n              [documentType]=\"user.documentType ?? 'CC'\"\n              [documentNumber]=\"user.documentNumber ?? ''\"\n              [nitVerificationDigit]=\"user.nitVerificationDigit ?? ''\"\n              [fiscalAddress]=\"user.fiscalAddress ?? ''\"\n              [fiscalCity]=\"user.fiscalCity ?? ''\"\n              [fiscalDepartment]=\"user.fiscalDepartment ?? ''\"\n              [taxRegime]=\"user.taxRegime ?? ''\"\n              [invoiceResolutionNumber]=\"user.invoiceResolutionNumber ?? ''\"\n              [invoiceResolutionDate]=\"user.invoiceResolutionDate ?? ''\"\n              [invoicePrefix]=\"user.invoicePrefix ?? ''\"\n              [invoiceRangeFrom]=\"user.invoiceRangeFrom ?? ''\"\n              [invoiceRangeTo]=\"user.invoiceRangeTo ?? ''\"\n              [invoiceResolutionValidFrom]=\"user.invoiceResolutionValidFrom ?? ''\"\n              [invoiceResolutionValidUntil]=\"user.invoiceResolutionValidUntil ?? ''\"\n              [saving]=\"savingBusinessProfile()\"\n              (saveChanges)=\"saveBusinessProfile($event)\"\n            />\n          </div>\n        }\n\n        @if (showPlanSection) {\n          <div\n            class=\"profile-tab-panel\"\n            role=\"tabpanel\"\n            id=\"profile-panel-plan\"\n            aria-labelledby=\"profile-tab-plan\"\n            [hidden]=\"activeTab() !== 'plan'\"\n          >\n            <app-profile-plan-card />\n          </div>\n        }\n\n        @if (showPaymentsSection) {\n          <div\n            class=\"profile-tab-panel\"\n            role=\"tabpanel\"\n            id=\"profile-panel-payments\"\n            aria-labelledby=\"profile-tab-payments\"\n            [hidden]=\"activeTab() !== 'payments'\"\n          >\n            <app-profile-payments-card />\n          </div>\n        }\n\n        <div\n          class=\"profile-tab-panel\"\n          role=\"tabpanel\"\n          id=\"profile-panel-security\"\n          aria-labelledby=\"profile-tab-security\"\n          [hidden]=\"activeTab() !== 'security'\"\n        >\n          <app-profile-security-card\n            [security]=\"user.security\"\n            (changePassword)=\"openPasswordDialog()\"\n          />\n          <app-legal-consent-card />\n        </div>\n      </div>\n\n      <aside class=\"profile-side-column\">\n        <app-profile-account-card [user]=\"user\" />\n\n        <section class=\"profile-note\">\n          <span><i class=\"pi pi-sparkles\"></i></span>\n          <div>\n            <strong>Todo en un solo lugar</strong>\n            <p>Tu perfil identifica tus movimientos y cambios de inventario.</p>\n          </div>\n        </section>\n      </aside>\n    </div>\n  } @else {\n    <section class=\"panel\">\n      <div class=\"empty-state\">\n        <span class=\"empty-icon\"><i class=\"pi pi-user\"></i></span>\n        <strong>No pudimos cargar tu perfil</strong>\n        <p>Comprueba la conexi\u00F3n e int\u00E9ntalo de nuevo.</p>\n        <button class=\"button button-primary button-small\" (click)=\"loadProfile()\">\n          Intentar de nuevo\n        </button>\n      </div>\n    </section>\n  }\n}\n\n@if (passwordDialogVisible()) {\n  <app-profile-password-dialog\n    [saving]=\"savingPassword()\"\n    (submitChange)=\"changePassword($event)\"\n    (close)=\"closePasswordDialog()\"\n  />\n}\n", dependencies: [{ kind: "component", type: BusinessProfileSectionComponent, selector: "app-business-profile-section", inputs: ["companyName", "logoUrl", "whatsapp", "phone", "documentType", "documentNumber", "nitVerificationDigit", "fiscalAddress", "fiscalCity", "fiscalDepartment", "taxRegime", "invoiceResolutionNumber", "invoiceResolutionDate", "invoicePrefix", "invoiceRangeFrom", "invoiceRangeTo", "invoiceResolutionValidFrom", "invoiceResolutionValidUntil", "saving"], outputs: ["saveChanges"] }, { kind: "component", type: LegalConsentCardComponent, selector: "app-legal-consent-card" }, { kind: "component", type: ProfileAccountCardComponent, selector: "app-profile-account-card", inputs: ["user"] }, { kind: "component", type: ProfileIdentityCardComponent, selector: "app-profile-identity-card", inputs: ["user", "saving"], outputs: ["save"] }, { kind: "component", type: ProfilePasswordDialogComponent, selector: "app-profile-password-dialog", inputs: ["saving"], outputs: ["submitChange", "close"] }, { kind: "component", type: ProfilePlanCardComponent, selector: "app-profile-plan-card" }, { kind: "component", type: ProfilePaymentsCardComponent, selector: "app-profile-payments-card" }, { kind: "component", type: ProfileSecurityCardComponent, selector: "app-profile-security-card", inputs: ["security"], outputs: ["changePassword"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ProfileComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-profile", standalone: true, imports: [
                        BusinessProfileSectionComponent,
                        LegalConsentCardComponent,
                        ProfileAccountCardComponent,
                        ProfileIdentityCardComponent,
                        ProfilePasswordDialogComponent,
                        ProfilePlanCardComponent,
                        ProfilePaymentsCardComponent,
                        ProfileSecurityCardComponent
                    ], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">TU ESPACIO</p>\n    <h1>Mi perfil</h1>\n    <p class=\"heading-subtitle\">\n      Administra tus datos personales y la seguridad de tu cuenta.\n    </p>\n  </div>\n</div>\n\n@if (loading()) {\n  <div class=\"loading-panel panel\">\n    <i class=\"pi pi-spin pi-spinner\"></i>\n    <span>Cargando perfil\u2026</span>\n  </div>\n} @else {\n  @if (profile(); as user) {\n    <div class=\"profile-grid\">\n      <div class=\"profile-main-column\">\n        <nav class=\"profile-tabs\" role=\"tablist\" aria-label=\"Secciones del perfil\">\n          @for (tab of tabs(); track tab.id; let i = $index) {\n            <button\n              class=\"profile-tab\"\n              type=\"button\"\n              role=\"tab\"\n              [id]=\"'profile-tab-' + tab.id\"\n              [attr.aria-selected]=\"activeTab() === tab.id\"\n              [attr.aria-controls]=\"'profile-panel-' + tab.id\"\n              [attr.tabindex]=\"activeTab() === tab.id ? 0 : -1\"\n              [class.profile-tab--active]=\"activeTab() === tab.id\"\n              (click)=\"selectTab(tab.id)\"\n              (keydown)=\"onTabKeydown($event, i)\"\n            >\n              <i [class]=\"tab.icon\" aria-hidden=\"true\"></i>\n              {{ tab.label }}\n            </button>\n          }\n        </nav>\n\n        <div\n          class=\"profile-tab-panel\"\n          role=\"tabpanel\"\n          id=\"profile-panel-personal\"\n          aria-labelledby=\"profile-tab-personal\"\n          [hidden]=\"activeTab() !== 'personal'\"\n        >\n          <app-profile-identity-card\n            [user]=\"user\"\n            [saving]=\"savingProfile()\"\n            (save)=\"saveProfile($event)\"\n          />\n        </div>\n\n        @if (showBusinessSettings && user.companyName && user.businessType) {\n          <div\n            class=\"profile-tab-panel\"\n            role=\"tabpanel\"\n            id=\"profile-panel-business\"\n            aria-labelledby=\"profile-tab-business\"\n            [hidden]=\"activeTab() !== 'business'\"\n          >\n            <app-business-profile-section\n              [companyName]=\"user.companyName\"\n              [logoUrl]=\"user.logoUrl ?? ''\"\n              [whatsapp]=\"user.whatsapp ?? ''\"\n              [phone]=\"user.phone ?? ''\"\n              [documentType]=\"user.documentType ?? 'CC'\"\n              [documentNumber]=\"user.documentNumber ?? ''\"\n              [nitVerificationDigit]=\"user.nitVerificationDigit ?? ''\"\n              [fiscalAddress]=\"user.fiscalAddress ?? ''\"\n              [fiscalCity]=\"user.fiscalCity ?? ''\"\n              [fiscalDepartment]=\"user.fiscalDepartment ?? ''\"\n              [taxRegime]=\"user.taxRegime ?? ''\"\n              [invoiceResolutionNumber]=\"user.invoiceResolutionNumber ?? ''\"\n              [invoiceResolutionDate]=\"user.invoiceResolutionDate ?? ''\"\n              [invoicePrefix]=\"user.invoicePrefix ?? ''\"\n              [invoiceRangeFrom]=\"user.invoiceRangeFrom ?? ''\"\n              [invoiceRangeTo]=\"user.invoiceRangeTo ?? ''\"\n              [invoiceResolutionValidFrom]=\"user.invoiceResolutionValidFrom ?? ''\"\n              [invoiceResolutionValidUntil]=\"user.invoiceResolutionValidUntil ?? ''\"\n              [saving]=\"savingBusinessProfile()\"\n              (saveChanges)=\"saveBusinessProfile($event)\"\n            />\n          </div>\n        }\n\n        @if (showPlanSection) {\n          <div\n            class=\"profile-tab-panel\"\n            role=\"tabpanel\"\n            id=\"profile-panel-plan\"\n            aria-labelledby=\"profile-tab-plan\"\n            [hidden]=\"activeTab() !== 'plan'\"\n          >\n            <app-profile-plan-card />\n          </div>\n        }\n\n        @if (showPaymentsSection) {\n          <div\n            class=\"profile-tab-panel\"\n            role=\"tabpanel\"\n            id=\"profile-panel-payments\"\n            aria-labelledby=\"profile-tab-payments\"\n            [hidden]=\"activeTab() !== 'payments'\"\n          >\n            <app-profile-payments-card />\n          </div>\n        }\n\n        <div\n          class=\"profile-tab-panel\"\n          role=\"tabpanel\"\n          id=\"profile-panel-security\"\n          aria-labelledby=\"profile-tab-security\"\n          [hidden]=\"activeTab() !== 'security'\"\n        >\n          <app-profile-security-card\n            [security]=\"user.security\"\n            (changePassword)=\"openPasswordDialog()\"\n          />\n          <app-legal-consent-card />\n        </div>\n      </div>\n\n      <aside class=\"profile-side-column\">\n        <app-profile-account-card [user]=\"user\" />\n\n        <section class=\"profile-note\">\n          <span><i class=\"pi pi-sparkles\"></i></span>\n          <div>\n            <strong>Todo en un solo lugar</strong>\n            <p>Tu perfil identifica tus movimientos y cambios de inventario.</p>\n          </div>\n        </section>\n      </aside>\n    </div>\n  } @else {\n    <section class=\"panel\">\n      <div class=\"empty-state\">\n        <span class=\"empty-icon\"><i class=\"pi pi-user\"></i></span>\n        <strong>No pudimos cargar tu perfil</strong>\n        <p>Comprueba la conexi\u00F3n e int\u00E9ntalo de nuevo.</p>\n        <button class=\"button button-primary button-small\" (click)=\"loadProfile()\">\n          Intentar de nuevo\n        </button>\n      </div>\n    </section>\n  }\n}\n\n@if (passwordDialogVisible()) {\n  <app-profile-password-dialog\n    [saving]=\"savingPassword()\"\n    (submitChange)=\"changePassword($event)\"\n    (close)=\"closePasswordDialog()\"\n  />\n}\n" }]
        }] });

var profile_component = /*#__PURE__*/Object.freeze({
    __proto__: null,
    ProfileComponent: ProfileComponent
});

/**
 * Control inline de escaneo para páginas operativas: muestra el estado de la
 * pistola (actividad reciente) y el acceso a la cámara. La pistola HID no se
 * puede detectar como dispositivo desde el navegador; el estado refleja si ha
 * enviado códigos recientemente.
 */
class BarcodeScanToolsComponent {
    scanner = inject(BarcodeScannerService);
    tools = inject(BarcodeToolsService);
    /** Etiqueta accesible del botón de cámara. */
    cameraLabel = input("Escanear con la cámara", ...(ngDevMode ? [{ debugName: "cameraLabel" }] : /* istanbul ignore next */ []));
    /** Texto visible del botón de cámara. */
    cameraText = input("Cámara", ...(ngDevMode ? [{ debugName: "cameraText" }] : /* istanbul ignore next */ []));
    /** Permite ocultar la segunda línea de estado en espacios muy reducidos. */
    showStatusText = input(true, ...(ngDevMode ? [{ debugName: "showStatusText" }] : /* istanbul ignore next */ []));
    scanned = output();
    state = this.scanner.state;
    statusLabel = computed(() => {
        switch (this.state()) {
            case "active":
                return "Activa";
            case "configured":
                return "Sin actividad";
            case "off":
                return "Desactivada";
            default:
                return "Escanea";
        }
    }, ...(ngDevMode ? [{ debugName: "statusLabel" }] : /* istanbul ignore next */ []));
    statusTitle = computed(() => {
        switch (this.state()) {
            case "active":
                return "Pistola activa: escanea un código o haz clic para probarla";
            case "configured":
                return "Pistola configurada sin actividad reciente: haz clic para probarla";
            case "off":
                return "Pistola desactivada: haz clic para activarla";
            default:
                return "Pistola lista: escanea un código o haz clic para configurarla";
        }
    }, ...(ngDevMode ? [{ debugName: "statusTitle" }] : /* istanbul ignore next */ []));
    openConfig() {
        this.tools.openConfig();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeScanToolsComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: BarcodeScanToolsComponent, isStandalone: true, selector: "app-barcode-scan-tools", inputs: { cameraLabel: { classPropertyName: "cameraLabel", publicName: "cameraLabel", isSignal: true, isRequired: false, transformFunction: null }, cameraText: { classPropertyName: "cameraText", publicName: "cameraText", isSignal: true, isRequired: false, transformFunction: null }, showStatusText: { classPropertyName: "showStatusText", publicName: "showStatusText", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { scanned: "scanned" }, ngImport: i0, template: "<div class=\"barcode-scan-tools\">\n  <button\n    type=\"button\"\n    class=\"barcode-scan-tools__gun barcode-scan-tools__gun--{{ state() }}\"\n    [title]=\"statusTitle()\"\n    [attr.aria-label]=\"statusTitle()\"\n    (click)=\"openConfig()\"\n  >\n    <i class=\"pi pi-barcode\" aria-hidden=\"true\"></i>\n    <span class=\"barcode-scan-tools__copy\">\n      <strong>Pistola</strong>\n      @if (showStatusText()) {\n        <small>{{ statusLabel() }}</small>\n      }\n    </span>\n    <span class=\"barcode-scan-tools__dot\" aria-hidden=\"true\"></span>\n  </button>\n\n  <app-barcode-camera-bar\n    [label]=\"cameraLabel()\"\n    [text]=\"cameraText()\"\n    [withLabel]=\"true\"\n    (scanned)=\"scanned.emit($event)\"\n  />\n</div>\n", styles: [":host{display:inline-flex;min-width:0}.barcode-scan-tools{display:flex;min-width:0;align-items:stretch;gap:6px}.barcode-scan-tools__gun{display:inline-flex;min-height:40px;align-items:center;gap:8px;padding:0 11px;border:1px solid rgba(30,42,36,.32);border-radius:10px;color:#dce5df;background:#0d1310;font:inherit;text-align:left;white-space:nowrap;cursor:pointer;transition:color .18s,border-color .18s,background .18s,box-shadow .18s}.barcode-scan-tools__gun:hover{color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-scan-tools__gun:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-scan-tools__gun i{font-size:14px}.barcode-scan-tools__copy{display:flex;flex-direction:column;gap:1px;line-height:1.1}.barcode-scan-tools__copy strong{font-size:10px;font-weight:650}.barcode-scan-tools__copy small{color:#a6b3ab;font-size:8px;font-weight:550}.barcode-scan-tools__dot{width:6px;height:6px;flex:0 0 auto;border-radius:50%;background:#111a15;box-shadow:0 0 0 2px #f3f6f4}.barcode-scan-tools__gun--active{color:#5fa98c;border-color:#1e2a2470;background:#5fa98c21}.barcode-scan-tools__gun--active .barcode-scan-tools__dot{background:#10b98124}.barcode-scan-tools__gun--configured{color:#f2c46b;border-color:#5fa98c57;background:#f59e0b1f}.barcode-scan-tools__gun--configured .barcode-scan-tools__dot{background:#f59e0b24}.barcode-scan-tools__gun--off{color:#a6b3ab;background:#0d1310}.barcode-scan-tools__gun--off .barcode-scan-tools__dot{background:#111a15}@media(max-width:760px){:host{flex:1 1 100%}.barcode-scan-tools{flex:1 1 100%}.barcode-scan-tools__gun{min-height:46px;flex:1}.barcode-scan-tools__copy strong{font-size:11px}.barcode-scan-tools__copy small{font-size:9px}}\n"], dependencies: [{ kind: "component", type: BarcodeCameraBarComponent, selector: "app-barcode-camera-bar", inputs: ["label", "text", "withLabel", "showTrigger", "openToken"], outputs: ["scanned"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: BarcodeScanToolsComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-barcode-scan-tools", standalone: true, imports: [BarcodeCameraBarComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"barcode-scan-tools\">\n  <button\n    type=\"button\"\n    class=\"barcode-scan-tools__gun barcode-scan-tools__gun--{{ state() }}\"\n    [title]=\"statusTitle()\"\n    [attr.aria-label]=\"statusTitle()\"\n    (click)=\"openConfig()\"\n  >\n    <i class=\"pi pi-barcode\" aria-hidden=\"true\"></i>\n    <span class=\"barcode-scan-tools__copy\">\n      <strong>Pistola</strong>\n      @if (showStatusText()) {\n        <small>{{ statusLabel() }}</small>\n      }\n    </span>\n    <span class=\"barcode-scan-tools__dot\" aria-hidden=\"true\"></span>\n  </button>\n\n  <app-barcode-camera-bar\n    [label]=\"cameraLabel()\"\n    [text]=\"cameraText()\"\n    [withLabel]=\"true\"\n    (scanned)=\"scanned.emit($event)\"\n  />\n</div>\n", styles: [":host{display:inline-flex;min-width:0}.barcode-scan-tools{display:flex;min-width:0;align-items:stretch;gap:6px}.barcode-scan-tools__gun{display:inline-flex;min-height:40px;align-items:center;gap:8px;padding:0 11px;border:1px solid rgba(30,42,36,.32);border-radius:10px;color:#dce5df;background:#0d1310;font:inherit;text-align:left;white-space:nowrap;cursor:pointer;transition:color .18s,border-color .18s,background .18s,box-shadow .18s}.barcode-scan-tools__gun:hover{color:#5fa98c;border-color:#1e2a247a;background:#111a15}.barcode-scan-tools__gun:focus-visible{outline:2px solid #5FA98C;outline-offset:2px}.barcode-scan-tools__gun i{font-size:14px}.barcode-scan-tools__copy{display:flex;flex-direction:column;gap:1px;line-height:1.1}.barcode-scan-tools__copy strong{font-size:10px;font-weight:650}.barcode-scan-tools__copy small{color:#a6b3ab;font-size:8px;font-weight:550}.barcode-scan-tools__dot{width:6px;height:6px;flex:0 0 auto;border-radius:50%;background:#111a15;box-shadow:0 0 0 2px #f3f6f4}.barcode-scan-tools__gun--active{color:#5fa98c;border-color:#1e2a2470;background:#5fa98c21}.barcode-scan-tools__gun--active .barcode-scan-tools__dot{background:#10b98124}.barcode-scan-tools__gun--configured{color:#f2c46b;border-color:#5fa98c57;background:#f59e0b1f}.barcode-scan-tools__gun--configured .barcode-scan-tools__dot{background:#f59e0b24}.barcode-scan-tools__gun--off{color:#a6b3ab;background:#0d1310}.barcode-scan-tools__gun--off .barcode-scan-tools__dot{background:#111a15}@media(max-width:760px){:host{flex:1 1 100%}.barcode-scan-tools{flex:1 1 100%}.barcode-scan-tools__gun{min-height:46px;flex:1}.barcode-scan-tools__copy strong{font-size:11px}.barcode-scan-tools__copy small{font-size:9px}}\n"] }]
        }], propDecorators: { cameraLabel: [{ type: i0.Input, args: [{ isSignal: true, alias: "cameraLabel", required: false }] }], cameraText: [{ type: i0.Input, args: [{ isSignal: true, alias: "cameraText", required: false }] }], showStatusText: [{ type: i0.Input, args: [{ isSignal: true, alias: "showStatusText", required: false }] }], scanned: [{ type: i0.Output, args: ["scanned"] }] } });

const EMPTY_SCAN = { code: "", seq: 0 };
function nextScan(current, code) {
    return { code, seq: current.seq + 1 };
}

const CANCEL_REASONS = [
    { value: "customer_left", label: "El cliente abandonó el lugar" },
    { value: "order_error", label: "Error al tomar el pedido" },
    { value: "out_of_stock", label: "Sin stock disponible" },
    { value: "customer_changed", label: "El cliente cambió de opinión" },
    { value: "other", label: "Otro motivo" },
];
function cancelReasonLabel(value) {
    return CANCEL_REASONS.find((r) => r.value === value)?.label ?? "";
}

/**
 * Diálogo para cancelar un pedido/venta con un motivo predefinido y una nota
 * opcional (obligatoria cuando el motivo es "Otro"). Reutilizable en cocina y
 * en la pantalla de ventas.
 */
class CancelOrderDialogComponent {
    title = input("Cancelar pedido", ...(ngDevMode ? [{ debugName: "title" }] : /* istanbul ignore next */ []));
    confirm = output();
    cancel = output();
    reasons = CANCEL_REASONS;
    reason = signal(null, ...(ngDevMode ? [{ debugName: "reason" }] : /* istanbul ignore next */ []));
    note = signal("", ...(ngDevMode ? [{ debugName: "note" }] : /* istanbul ignore next */ []));
    canConfirm() {
        const r = this.reason();
        if (!r)
            return false;
        if (r === "other")
            return this.note().trim().length > 0;
        return true;
    }
    submit() {
        const r = this.reason();
        if (!r || !this.canConfirm())
            return;
        this.confirm.emit({ reason: r, note: this.note().trim() });
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CancelOrderDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: CancelOrderDialogComponent, isStandalone: true, selector: "app-cancel-order-dialog", inputs: { title: { classPropertyName: "title", publicName: "title", isSignal: true, isRequired: false, transformFunction: null } }, outputs: { confirm: "confirm", cancel: "cancel" }, ngImport: i0, template: "<div class=\"dialog-backdrop\" (click)=\"cancel.emit()\">\n  <section class=\"form-dialog cancel-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cancel-order-title\" (click)=\"$event.stopPropagation()\">\n    <div class=\"dialog-heading\">\n      <div><p class=\"eyebrow\">CANCELAR</p><h2 id=\"cancel-order-title\">{{ title() }}</h2></div>\n      <button class=\"icon-button\" (click)=\"cancel.emit()\" aria-label=\"Cerrar\"><i class=\"pi pi-times\"></i></button>\n    </div>\n    <div class=\"dialog-form\">\n      <p class=\"cancel-hint\">Selecciona el motivo de la cancelaci\u00F3n. El pedido saldr\u00E1 de la cola y se repondr\u00E1 el stock.</p>\n      <div class=\"cancel-reasons\">\n        @for (r of reasons; track r.value) {\n          <button type=\"button\" class=\"cancel-reason\" [class.cancel-reason--active]=\"reason() === r.value\" (click)=\"reason.set(r.value)\">\n            {{ r.label }}\n          </button>\n        }\n      </div>\n      @if (reason() === \"other\") {\n        <label class=\"form-field\">\n          <span>Describe el motivo <b>*</b></span>\n          <input [ngModel]=\"note()\" (ngModelChange)=\"note.set($event)\" name=\"note\" maxlength=\"300\" placeholder=\"Ej. Falla en la cocina\" />\n        </label>\n      } @else {\n        <label class=\"form-field\">\n          <span>Nota (opcional)</span>\n          <input [ngModel]=\"note()\" (ngModelChange)=\"note.set($event)\" name=\"note\" maxlength=\"300\" placeholder=\"Detalle adicional\" />\n        </label>\n      }\n      <div class=\"dialog-actions\">\n        <button class=\"button button-secondary\" (click)=\"cancel.emit()\">Volver</button>\n        <button class=\"button button-danger\" [disabled]=\"!canConfirm()\" (click)=\"submit()\"><i class=\"pi pi-ban\"></i> Cancelar pedido</button>\n      </div>\n    </div>\n  </section>\n</div>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CancelOrderDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-cancel-order-dialog", standalone: true, imports: [FormsModule], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"dialog-backdrop\" (click)=\"cancel.emit()\">\n  <section class=\"form-dialog cancel-dialog\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cancel-order-title\" (click)=\"$event.stopPropagation()\">\n    <div class=\"dialog-heading\">\n      <div><p class=\"eyebrow\">CANCELAR</p><h2 id=\"cancel-order-title\">{{ title() }}</h2></div>\n      <button class=\"icon-button\" (click)=\"cancel.emit()\" aria-label=\"Cerrar\"><i class=\"pi pi-times\"></i></button>\n    </div>\n    <div class=\"dialog-form\">\n      <p class=\"cancel-hint\">Selecciona el motivo de la cancelaci\u00F3n. El pedido saldr\u00E1 de la cola y se repondr\u00E1 el stock.</p>\n      <div class=\"cancel-reasons\">\n        @for (r of reasons; track r.value) {\n          <button type=\"button\" class=\"cancel-reason\" [class.cancel-reason--active]=\"reason() === r.value\" (click)=\"reason.set(r.value)\">\n            {{ r.label }}\n          </button>\n        }\n      </div>\n      @if (reason() === \"other\") {\n        <label class=\"form-field\">\n          <span>Describe el motivo <b>*</b></span>\n          <input [ngModel]=\"note()\" (ngModelChange)=\"note.set($event)\" name=\"note\" maxlength=\"300\" placeholder=\"Ej. Falla en la cocina\" />\n        </label>\n      } @else {\n        <label class=\"form-field\">\n          <span>Nota (opcional)</span>\n          <input [ngModel]=\"note()\" (ngModelChange)=\"note.set($event)\" name=\"note\" maxlength=\"300\" placeholder=\"Detalle adicional\" />\n        </label>\n      }\n      <div class=\"dialog-actions\">\n        <button class=\"button button-secondary\" (click)=\"cancel.emit()\">Volver</button>\n        <button class=\"button button-danger\" [disabled]=\"!canConfirm()\" (click)=\"submit()\"><i class=\"pi pi-ban\"></i> Cancelar pedido</button>\n      </div>\n    </div>\n  </section>\n</div>\n" }]
        }], propDecorators: { title: [{ type: i0.Input, args: [{ isSignal: true, alias: "title", required: false }] }], confirm: [{ type: i0.Output, args: ["confirm"] }], cancel: [{ type: i0.Output, args: ["cancel"] }] } });

class ConfirmDialogComponent {
    confirmService = inject(ConfirmService);
    // Si el usuario cierra el diálogo (ESC/overlay), se trata como rechazo.
    onVisibleChange(visible) {
        if (!visible)
            this.confirmService.reject();
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ConfirmDialogComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: ConfirmDialogComponent, isStandalone: true, selector: "app-confirm-dialog", ngImport: i0, template: "<p-dialog styleClass=\"glass-dialog\" [header]=\"confirmService.options().title\"\n          [visible]=\"confirmService.visible()\"\n          (visibleChange)=\"onVisibleChange($event)\"\n          [modal]=\"true\" [closable]=\"false\" [draggable]=\"false\"\n          [style]=\"{width: '400px'}\">\n  <p class=\"confirm-dialog-message\">{{ confirmService.options().message }}</p>\n  <ng-template #footer>\n    <div class=\"confirm-dialog-actions\">\n      <p-button [label]=\"confirmService.options().cancelLabel ?? 'Cancelar'\" [text]=\"true\" (onClick)=\"confirmService.reject()\" />\n      <p-button [label]=\"confirmService.options().confirmLabel ?? 'Confirmar'\"\n                [severity]=\"confirmService.options().severity === 'danger' ? 'danger' : 'primary'\"\n                (onClick)=\"confirmService.accept()\" />\n    </div>\n  </ng-template>\n</p-dialog>\n", dependencies: [{ kind: "ngmodule", type: DialogModule }, { kind: "component", type: i1$3.Dialog, selector: "p-dialog", inputs: ["hostName", "header", "draggable", "resizable", "contentStyle", "contentStyleClass", "modal", "closeOnEscape", "dismissableMask", "rtl", "closable", "breakpoints", "styleClass", "maskStyleClass", "maskStyle", "showHeader", "blockScroll", "autoZIndex", "baseZIndex", "minX", "minY", "focusOnShow", "maximizable", "keepInViewport", "focusTrap", "transitionOptions", "maskMotionOptions", "motionOptions", "closeIcon", "closeAriaLabel", "closeTabindex", "minimizeIcon", "maximizeIcon", "closeButtonProps", "maximizeButtonProps", "visible", "style", "position", "role", "appendTo", "content", "contentTemplate", "footerTemplate", "closeIconTemplate", "maximizeIconTemplate", "minimizeIconTemplate", "headlessTemplate"], outputs: ["onShow", "onHide", "visibleChange", "onResizeInit", "onResizeEnd", "onDragEnd", "onMaximize"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ConfirmDialogComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-confirm-dialog', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [DialogModule, ButtonModule], template: "<p-dialog styleClass=\"glass-dialog\" [header]=\"confirmService.options().title\"\n          [visible]=\"confirmService.visible()\"\n          (visibleChange)=\"onVisibleChange($event)\"\n          [modal]=\"true\" [closable]=\"false\" [draggable]=\"false\"\n          [style]=\"{width: '400px'}\">\n  <p class=\"confirm-dialog-message\">{{ confirmService.options().message }}</p>\n  <ng-template #footer>\n    <div class=\"confirm-dialog-actions\">\n      <p-button [label]=\"confirmService.options().cancelLabel ?? 'Cancelar'\" [text]=\"true\" (onClick)=\"confirmService.reject()\" />\n      <p-button [label]=\"confirmService.options().confirmLabel ?? 'Confirmar'\"\n                [severity]=\"confirmService.options().severity === 'danger' ? 'danger' : 'primary'\"\n                (onClick)=\"confirmService.accept()\" />\n    </div>\n  </ng-template>\n</p-dialog>\n" }]
        }] });

class ContentLoaderComponent {
    message = input('Cargando…', ...(ngDevMode ? [{ debugName: "message" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContentLoaderComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.1.0", version: "21.2.27", type: ContentLoaderComponent, isStandalone: true, selector: "app-content-loader", inputs: { message: { classPropertyName: "message", publicName: "message", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "<section class=\"content-loader\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n  <i class=\"pi pi-spin pi-spinner content-loader__icon\" aria-hidden=\"true\"></i>\n  <span>{{ message() }}</span>\n</section>\n", styles: [".content-loader{min-height:16rem;display:flex;align-items:center;justify-content:center;gap:.625rem;color:var(--deploy-text-muted);font-size:.8125rem}.content-loader__icon{color:var(--deploy-accent);font-size:1rem}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContentLoaderComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-content-loader', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "<section class=\"content-loader\" role=\"status\" aria-live=\"polite\" aria-busy=\"true\">\n  <i class=\"pi pi-spin pi-spinner content-loader__icon\" aria-hidden=\"true\"></i>\n  <span>{{ message() }}</span>\n</section>\n", styles: [".content-loader{min-height:16rem;display:flex;align-items:center;justify-content:center;gap:.625rem;color:var(--deploy-text-muted);font-size:.8125rem}.content-loader__icon{color:var(--deploy-accent);font-size:1rem}\n"] }]
        }], propDecorators: { message: [{ type: i0.Input, args: [{ isSignal: true, alias: "message", required: false }] }] } });

class LoadingBarComponent {
    loading = inject(LoadingService);
    router = inject(Router);
    routerSubscription;
    ngOnInit() {
        this.routerSubscription = this.router.events.subscribe((event) => {
            if (event instanceof RouteConfigLoadStart)
                this.loading.start();
            if (event instanceof RouteConfigLoadEnd || event instanceof NavigationCancel || event instanceof NavigationError) {
                this.loading.stop();
            }
        });
    }
    ngOnDestroy() { this.routerSubscription?.unsubscribe(); }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoadingBarComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: LoadingBarComponent, isStandalone: true, selector: "app-loading-bar", ngImport: i0, template: "@if (loading.loading()) {\n  <div class=\"loading-bar\">\n    <div class=\"loading-bar__progress\"></div>\n  </div>\n}\n", styles: [".loading-bar{position:fixed;top:0;left:0;right:0;height:3px;z-index:9999;background:transparent;overflow:hidden}.loading-bar__progress{height:100%;width:40%;background:linear-gradient(90deg,transparent,var(--deploy-primary),var(--deploy-primary),transparent);border-radius:0 2px 2px 0;animation:loading-slide 1.2s ease-in-out infinite}@keyframes loading-slide{0%{transform:translate(-100%)}to{transform:translate(350%)}}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: LoadingBarComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-loading-bar', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (loading.loading()) {\n  <div class=\"loading-bar\">\n    <div class=\"loading-bar__progress\"></div>\n  </div>\n}\n", styles: [".loading-bar{position:fixed;top:0;left:0;right:0;height:3px;z-index:9999;background:transparent;overflow:hidden}.loading-bar__progress{height:100%;width:40%;background:linear-gradient(90deg,transparent,var(--deploy-primary),var(--deploy-primary),transparent);border-radius:0 2px 2px 0;animation:loading-slide 1.2s ease-in-out infinite}@keyframes loading-slide{0%{transform:translate(-100%)}to{transform:translate(350%)}}\n"] }]
        }] });

class PlanLimitBannerComponent {
    label = input.required(...(ngDevMode ? [{ debugName: "label" }] : /* istanbul ignore next */ []));
    plan = input.required(...(ngDevMode ? [{ debugName: "plan" }] : /* istanbul ignore next */ []));
    limit = input(null, ...(ngDevMode ? [{ debugName: "limit" }] : /* istanbul ignore next */ []));
    atLimit = computed(() => (this.limit()?.remaining ?? 1) === 0, ...(ngDevMode ? [{ debugName: "atLimit" }] : /* istanbul ignore next */ []));
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlanLimitBannerComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: PlanLimitBannerComponent, isStandalone: true, selector: "app-plan-limit-banner", inputs: { label: { classPropertyName: "label", publicName: "label", isSignal: true, isRequired: true, transformFunction: null }, plan: { classPropertyName: "plan", publicName: "plan", isSignal: true, isRequired: true, transformFunction: null }, limit: { classPropertyName: "limit", publicName: "limit", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "@if (limit(); as usage) {\n  <div class=\"plan-limit-banner\" [class.plan-limit-banner--reached]=\"atLimit()\">\n    <i class=\"pi\" [class.pi-info-circle]=\"!atLimit()\" [class.pi-exclamation-circle]=\"atLimit()\" aria-hidden=\"true\"></i>\n    <span>\n      Plan <strong>{{ plan() }}</strong>: {{ usage.used }}/{{ usage.max }} {{ label() }}\n      @if (atLimit()) {\n        \u2014 alcanzaste el l\u00EDmite. Desactiva o elimina registros para crear nuevos.\n      }\n    </span>\n  </div>\n}\n", styles: [".plan-limit-banner{display:flex;align-items:center;gap:.5rem;margin-bottom:1rem;padding:.625rem .875rem;border:1px solid var(--deploy-surface-3);border-radius:.75rem;background:var(--deploy-surface-1);color:var(--deploy-text-muted);font-size:.8125rem}.plan-limit-banner i{color:var(--deploy-accent);font-size:.9375rem}.plan-limit-banner strong{color:var(--deploy-text);text-transform:capitalize}.plan-limit-banner--reached{border-color:#5fa98c66;background:#5fa98c2b;color:var(--deploy-text)}.plan-limit-banner--reached i{color:var(--deploy-warning)}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: PlanLimitBannerComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-plan-limit-banner", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "@if (limit(); as usage) {\n  <div class=\"plan-limit-banner\" [class.plan-limit-banner--reached]=\"atLimit()\">\n    <i class=\"pi\" [class.pi-info-circle]=\"!atLimit()\" [class.pi-exclamation-circle]=\"atLimit()\" aria-hidden=\"true\"></i>\n    <span>\n      Plan <strong>{{ plan() }}</strong>: {{ usage.used }}/{{ usage.max }} {{ label() }}\n      @if (atLimit()) {\n        \u2014 alcanzaste el l\u00EDmite. Desactiva o elimina registros para crear nuevos.\n      }\n    </span>\n  </div>\n}\n", styles: [".plan-limit-banner{display:flex;align-items:center;gap:.5rem;margin-bottom:1rem;padding:.625rem .875rem;border:1px solid var(--deploy-surface-3);border-radius:.75rem;background:var(--deploy-surface-1);color:var(--deploy-text-muted);font-size:.8125rem}.plan-limit-banner i{color:var(--deploy-accent);font-size:.9375rem}.plan-limit-banner strong{color:var(--deploy-text);text-transform:capitalize}.plan-limit-banner--reached{border-color:#5fa98c66;background:#5fa98c2b;color:var(--deploy-text)}.plan-limit-banner--reached i{color:var(--deploy-warning)}\n"] }]
        }], propDecorators: { label: [{ type: i0.Input, args: [{ isSignal: true, alias: "label", required: true }] }], plan: [{ type: i0.Input, args: [{ isSignal: true, alias: "plan", required: true }] }], limit: [{ type: i0.Input, args: [{ isSignal: true, alias: "limit", required: false }] }] } });

class ToastComponent {
    notificationService = inject(NotificationService);
    getIcon(severity) {
        switch (severity) {
            case 'success': return 'pi pi-check-circle';
            case 'error': return 'pi pi-times-circle';
            case 'warn': return 'pi pi-exclamation-triangle';
            default: return 'pi pi-info-circle';
        }
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ToastComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ToastComponent, isStandalone: true, selector: "app-toast", ngImport: i0, template: "<div class=\"toast-stack\" role=\"region\" aria-label=\"Notificaciones\">\n  @for (n of notificationService.notifications(); track n.id) {\n    <article class=\"toast\" [class]=\"'toast toast--' + n.severity\" role=\"status\">\n      <span class=\"toast__icon\" aria-hidden=\"true\">\n        <i [class]=\"getIcon(n.severity)\"></i>\n      </span>\n      <div class=\"toast__body\">\n        <strong class=\"toast__summary\">{{ n.summary }}</strong>\n        @if (n.detail) {\n          <p class=\"toast__detail\">{{ n.detail }}</p>\n        }\n      </div>\n      <button\n        type=\"button\"\n        class=\"toast__close\"\n        aria-label=\"Cerrar notificaci\u00F3n\"\n        (click)=\"notificationService.remove(n.id)\"\n      >\n        <i class=\"pi pi-times\" aria-hidden=\"true\"></i>\n      </button>\n    </article>\n  }\n</div>\n", styles: [":host{display:contents}.toast-stack{position:fixed;top:18px;right:18px;z-index:20000;display:flex;flex-direction:column;gap:10px;width:min(390px,calc(100vw - 36px));pointer-events:none}.toast{--toast-accent: var(--deploy-info);display:flex;align-items:flex-start;gap:11px;padding:13px 13px 13px 14px;border:1px solid var(--deploy-border);border-left:3px solid var(--toast-accent);border-radius:12px;background:var(--deploy-bg-card);box-shadow:var(--deploy-shadow-md);color:var(--deploy-text);pointer-events:auto;animation:toast-in .18s cubic-bezier(.2,.8,.2,1)}.toast--success{--toast-accent: var(--deploy-success)}.toast--error{--toast-accent: var(--deploy-error)}.toast--warn{--toast-accent: var(--deploy-warning)}.toast--info{--toast-accent: var(--deploy-info)}.toast__icon{display:grid;width:30px;height:30px;flex:0 0 auto;place-items:center;border-radius:9px;color:var(--toast-accent);background:color-mix(in srgb,var(--toast-accent) 14%,transparent);font-size:14px}.toast__body{min-width:0;flex:1;padding-top:2px}.toast__summary{display:block;color:var(--deploy-text);font-size:12px;font-weight:650;line-height:1.35}.toast__detail{margin:4px 0 0;color:var(--deploy-text-secondary);font-size:10px;line-height:1.5;overflow-wrap:anywhere}.toast__close{display:grid;width:24px;height:24px;flex:0 0 auto;place-items:center;border:0;border-radius:7px;color:var(--deploy-text-muted);background:transparent;cursor:pointer;font-size:10px;transition:color .15s ease,background .15s ease}.toast__close:hover{color:var(--deploy-text);background:var(--deploy-surface-3)}.toast__close:focus-visible{outline:2px solid var(--toast-accent);outline-offset:2px}@keyframes toast-in{0%{opacity:0;transform:translate(18px)}to{opacity:1;transform:translate(0)}}@media(max-width:640px){.toast-stack{top:12px;right:12px;left:12px;width:auto}}\n"], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ToastComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-toast', standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"toast-stack\" role=\"region\" aria-label=\"Notificaciones\">\n  @for (n of notificationService.notifications(); track n.id) {\n    <article class=\"toast\" [class]=\"'toast toast--' + n.severity\" role=\"status\">\n      <span class=\"toast__icon\" aria-hidden=\"true\">\n        <i [class]=\"getIcon(n.severity)\"></i>\n      </span>\n      <div class=\"toast__body\">\n        <strong class=\"toast__summary\">{{ n.summary }}</strong>\n        @if (n.detail) {\n          <p class=\"toast__detail\">{{ n.detail }}</p>\n        }\n      </div>\n      <button\n        type=\"button\"\n        class=\"toast__close\"\n        aria-label=\"Cerrar notificaci\u00F3n\"\n        (click)=\"notificationService.remove(n.id)\"\n      >\n        <i class=\"pi pi-times\" aria-hidden=\"true\"></i>\n      </button>\n    </article>\n  }\n</div>\n", styles: [":host{display:contents}.toast-stack{position:fixed;top:18px;right:18px;z-index:20000;display:flex;flex-direction:column;gap:10px;width:min(390px,calc(100vw - 36px));pointer-events:none}.toast{--toast-accent: var(--deploy-info);display:flex;align-items:flex-start;gap:11px;padding:13px 13px 13px 14px;border:1px solid var(--deploy-border);border-left:3px solid var(--toast-accent);border-radius:12px;background:var(--deploy-bg-card);box-shadow:var(--deploy-shadow-md);color:var(--deploy-text);pointer-events:auto;animation:toast-in .18s cubic-bezier(.2,.8,.2,1)}.toast--success{--toast-accent: var(--deploy-success)}.toast--error{--toast-accent: var(--deploy-error)}.toast--warn{--toast-accent: var(--deploy-warning)}.toast--info{--toast-accent: var(--deploy-info)}.toast__icon{display:grid;width:30px;height:30px;flex:0 0 auto;place-items:center;border-radius:9px;color:var(--toast-accent);background:color-mix(in srgb,var(--toast-accent) 14%,transparent);font-size:14px}.toast__body{min-width:0;flex:1;padding-top:2px}.toast__summary{display:block;color:var(--deploy-text);font-size:12px;font-weight:650;line-height:1.35}.toast__detail{margin:4px 0 0;color:var(--deploy-text-secondary);font-size:10px;line-height:1.5;overflow-wrap:anywhere}.toast__close{display:grid;width:24px;height:24px;flex:0 0 auto;place-items:center;border:0;border-radius:7px;color:var(--deploy-text-muted);background:transparent;cursor:pointer;font-size:10px;transition:color .15s ease,background .15s ease}.toast__close:hover{color:var(--deploy-text);background:var(--deploy-surface-3)}.toast__close:focus-visible{outline:2px solid var(--toast-accent);outline-offset:2px}@keyframes toast-in{0%{opacity:0;transform:translate(18px)}to{opacity:1;transform:translate(0)}}@media(max-width:640px){.toast-stack{top:12px;right:12px;left:12px;width:auto}}\n"] }]
        }] });

function formatDuration(ms) {
    if (!ms || ms < 0)
        ms = 0;
    const totalSec = Math.floor(ms / 1000);
    const h = Math.floor(totalSec / 3600);
    const m = Math.floor((totalSec % 3600) / 60);
    const s = totalSec % 60;
    const pad = (n) => String(n).padStart(2, '0');
    return `${pad(h)}:${pad(m)}:${pad(s)}`;
}
function formatDurationShort(ms) {
    if (!ms || ms < 0)
        return '0m';
    const totalMin = Math.floor(ms / 60000);
    const h = Math.floor(totalMin / 60);
    const m = totalMin % 60;
    if (h > 0)
        return m > 0 ? `${h}h ${m}m` : `${h}h`;
    if (m > 0)
        return `${m}m`;
    return `${Math.floor(ms / 1000)}s`;
}

function normalize(row, kind) {
    return {
        id: row.id ?? 0,
        kind: row.kind ?? kind,
        code: row.code ?? '',
        name: row.name ?? row.fullName ?? '',
        documentNumber: row.documentNumber ?? '',
        phone: row.phone ?? '',
        email: row.email ?? '',
        address: row.address ?? '',
        status: row.status ?? 'active',
    };
}
class ContactsService {
    api = inject(ApiService);
    list(kind, query = {}) {
        if (kind === 'contacts') {
            return this.api.list('/foundation/contacts', query).pipe(map((response) => ({
                ...response,
                data: (response.data ?? []).map((row) => normalize(row, (row.kind ?? 'customer'))),
            })));
        }
        const normalizedKind = kind === 'customers' ? 'customer' : 'supplier';
        return this.api.list(`/foundation/${kind}`, query).pipe(map((response) => ({
            ...response,
            data: (response.data ?? []).map((row) => normalize(row, normalizedKind)),
        })));
    }
    create(kind, input) {
        return this.api.post(`/foundation/${kind}`, this.payload(kind, input));
    }
    update(kind, id, input) {
        return this.api.put(`/foundation/${kind}/${id}`, this.payload(kind, input));
    }
    setStatus(kind, id, status) {
        return this.api.patch(`/foundation/${kind}/${id}/status`, { status });
    }
    payload(kind, input) {
        const body = {
            documentNumber: input.documentNumber?.trim() ?? '',
            phone: input.phone?.trim() ?? '',
            email: input.email?.trim() ?? '',
            address: input.address?.trim() ?? '',
        };
        if (kind === 'suppliers')
            body['name'] = input.name.trim();
        else
            body['fullName'] = input.name.trim();
        return body;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class ContactsPageComponent {
    kind = input('customers', ...(ngDevMode ? [{ debugName: "kind" }] : /* istanbul ignore next */ []));
    pageSize = DEFAULT_PAGE_SIZE;
    service = inject(ContactsService);
    notifications = inject(NotificationService);
    confirm = inject(ConfirmService);
    contacts = signal([], ...(ngDevMode ? [{ debugName: "contacts" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    pageCount = signal(1, ...(ngDevMode ? [{ debugName: "pageCount" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    dialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "dialogOpen" }] : /* istanbul ignore next */ []));
    editingId = signal(null, ...(ngDevMode ? [{ debugName: "editingId" }] : /* istanbul ignore next */ []));
    search = '';
    status = 'all';
    form = this.emptyForm();
    get title() {
        if (this.kind() === 'suppliers')
            return 'Proveedores';
        if (this.kind() === 'contacts')
            return 'Contactos';
        return 'Clientes';
    }
    get singular() {
        return this.kind() === 'suppliers' ? 'proveedor' : 'cliente';
    }
    get editable() {
        return this.kind() !== 'contacts';
    }
    ngOnInit() {
        this.load();
    }
    load() {
        this.loading.set(true);
        this.service.list(this.kind(), {
            page: this.page(),
            limit: this.pageSize,
            search: this.search.trim(),
            ...(this.status !== 'all' ? { status: this.status } : {}),
        }).subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.contacts.set(response.data ?? []);
                this.pageCount.set(totalPages);
                this.total.set(response.pagination?.total ?? response.data?.length ?? 0);
                this.loading.set(false);
            },
            error: () => {
                this.loading.set(false);
                this.notifications.error('No pudimos cargar los contactos');
            },
        });
    }
    applySearch() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        if (page < 1 || page > this.pageCount())
            return;
        this.page.set(page);
        this.load();
    }
    openCreate() {
        this.editingId.set(null);
        this.form = this.emptyForm();
        this.dialogOpen.set(true);
    }
    openEdit(contact) {
        this.editingId.set(contact.id);
        this.form = {
            name: contact.name,
            documentNumber: contact.documentNumber ?? '',
            phone: contact.phone ?? '',
            email: contact.email ?? '',
            address: contact.address ?? '',
        };
        this.dialogOpen.set(true);
    }
    save() {
        if (this.form.name.trim().length < 2) {
            this.notifications.warn('Revisa el nombre', 'Escribe al menos dos caracteres.');
            return;
        }
        if (this.kind() === 'customers' && (this.form.phone?.trim().length ?? 0) < 7) {
            this.notifications.warn('Revisa el celular', 'El teléfono es obligatorio para clientes.');
            return;
        }
        this.saving.set(true);
        const id = this.editingId();
        const request = id
            ? this.service.update(this.kind(), id, this.form)
            : this.service.create(this.kind(), this.form);
        request.subscribe({
            next: () => {
                this.saving.set(false);
                this.dialogOpen.set(false);
                this.notifications.success(id ? 'Contacto actualizado' : 'Contacto creado');
                this.load();
            },
            error: () => {
                this.saving.set(false);
                this.notifications.error('No pudimos guardar el contacto');
            },
        });
    }
    async toggleStatus(contact) {
        const next = contact.status === 'active' ? 'inactive' : 'active';
        const ok = await this.confirm.ask({
            title: next === 'inactive' ? `Desactivar ${this.singular}` : `Activar ${this.singular}`,
            message: `${contact.name} quedará ${next === 'inactive' ? 'inactivo' : 'activo'}.`,
            confirmLabel: next === 'inactive' ? 'Desactivar' : 'Activar',
            cancelLabel: 'Cancelar',
            severity: next === 'inactive' ? 'danger' : 'info',
        });
        if (!ok)
            return;
        this.service.setStatus(this.kind(), contact.id, next).subscribe({
            next: () => {
                this.notifications.success(next === 'inactive' ? 'Contacto desactivado' : 'Contacto activado');
                this.load();
            },
        });
    }
    emptyForm() {
        return { name: '', documentNumber: '', phone: '', email: '', address: '' };
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsPageComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ContactsPageComponent, isStandalone: true, selector: "app-foundation-contacts-page", inputs: { kind: { classPropertyName: "kind", publicName: "kind", isSignal: true, isRequired: false, transformFunction: null } }, ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">DIRECTORIO</p>\n    <h1>{{ title }}</h1>\n    <p class=\"heading-subtitle\">Datos maestros compartidos por todos los productos Nemkit.</p>\n  </div>\n  @if (editable) {\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\"></i> Nuevo {{ singular }}\n    </button>\n  }\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <label class=\"form-field\">\n      <span>Buscar</span>\n      <input type=\"search\" [(ngModel)]=\"search\" name=\"search\" placeholder=\"Nombre, documento, tel\u00E9fono o c\u00F3digo\" (keyup.enter)=\"applySearch()\" />\n    </label>\n    <label class=\"form-field\">\n      <span>Estado</span>\n      <select [(ngModel)]=\"status\" name=\"status\" (change)=\"applySearch()\">\n        <option value=\"all\">Todos</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n    </label>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"applySearch()\">\n      <i class=\"pi pi-search\"></i> Buscar\n    </button>\n    <button class=\"icon-button\" type=\"button\" title=\"Actualizar\" aria-label=\"Actualizar\" (click)=\"load()\">\n      <i class=\"pi pi-refresh\"></i>\n    </button>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando {{ title.toLowerCase() }}\u2026</span></div>\n  } @else if (contacts().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th>NOMBRE</th>\n            <th>DOCUMENTO</th>\n            <th>TEL\u00C9FONO</th>\n            <th>CORREO</th>\n            <th>ESTADO</th>\n            @if (editable) { <th>ACCIONES</th> }\n          </tr>\n        </thead>\n        <tbody>\n          @for (contact of contacts(); track contact.id) {\n            <tr>\n              <td data-label=\"Nombre\"><strong>{{ contact.name }}</strong><small class=\"table-subtext\">{{ contact.code }}</small></td>\n              <td data-label=\"Documento\">{{ contact.documentNumber || \"\u2014\" }}</td>\n              <td data-label=\"Tel\u00E9fono\">{{ contact.phone || \"\u2014\" }}</td>\n              <td data-label=\"Correo\">{{ contact.email || \"\u2014\" }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"document-status\" [class.document-status--void]=\"contact.status !== 'active'\">\n                  <i [class]=\"contact.status === 'active' ? 'pi pi-check-circle' : 'pi pi-ban'\"></i>\n                  {{ contact.status === 'active' ? 'Activo' : 'Inactivo' }}\n                </span>\n              </td>\n              @if (editable) {\n                <td data-label=\"Acciones\">\n                  <div class=\"contact-actions\">\n                    <button class=\"icon-button\" type=\"button\" title=\"Editar\" aria-label=\"Editar\" (click)=\"openEdit(contact)\"><i class=\"pi pi-pencil\"></i></button>\n                    <button class=\"icon-button\" type=\"button\" [title]=\"contact.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"contact.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(contact)\">\n                      <i [class]=\"contact.status === 'active' ? 'pi pi-ban' : 'pi pi-check'\"></i>\n                    </button>\n                  </div>\n                </td>\n              }\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-users\"></i></span>\n      <strong>A\u00FAn no hay {{ title.toLowerCase() }}</strong>\n      <p>Registra el primero para empezar a operar.</p>\n      @if (editable) {\n        <button class=\"button button-primary button-small\" type=\"button\" (click)=\"openCreate()\"><i class=\"pi pi-plus\"></i> Registrar {{ singular }}</button>\n      }\n    </div>\n  }\n</section>\n\n<p-dialog [visible]=\"dialogOpen()\" (visibleChange)=\"dialogOpen.set($event)\" [modal]=\"true\" [style]=\"{ width: 'min(96vw, 620px)' }\" [header]=\"editingId() ? 'Editar ' + singular : 'Nuevo ' + singular\">\n  <div class=\"contact-form\">\n    <label class=\"form-field form-field--wide\"><span>Nombre completo *</span><input [(ngModel)]=\"form.name\" name=\"name\" maxlength=\"120\" /></label>\n    <label class=\"form-field\"><span>Documento *</span><input [(ngModel)]=\"form.documentNumber\" name=\"documentNumber\" maxlength=\"40\" /></label>\n    <label class=\"form-field\"><span>Tel\u00E9fono{{ kind() === 'customers' ? ' *' : '' }}</span><input [(ngModel)]=\"form.phone\" name=\"phone\" maxlength=\"20\" /></label>\n    <label class=\"form-field\"><span>Correo</span><input [(ngModel)]=\"form.email\" name=\"email\" type=\"email\" maxlength=\"254\" /></label>\n    <label class=\"form-field form-field--wide\"><span>Direcci\u00F3n</span><input [(ngModel)]=\"form.address\" name=\"address\" maxlength=\"300\" /></label>\n  </div>\n  <div class=\"dialog-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"dialogOpen.set(false)\">Cancelar</button>\n    <button class=\"button button-primary\" type=\"button\" [disabled]=\"saving()\" (click)=\"save()\">\n      <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-check]=\"!saving()\"></i>\n      {{ saving() ? 'Guardando\u2026' : 'Guardar' }}\n    </button>\n  </div>\n</p-dialog>\n", styles: [".contact-actions{display:flex;gap:4px}.contact-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:4px 0 8px}.contact-form .form-field{display:flex;flex-direction:column;gap:5px}.contact-form .form-field--wide{grid-column:1 / -1}.contact-form input{width:100%}@media(max-width:640px){.contact-form{grid-template-columns:1fr}}\n"], dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "ngmodule", type: DialogModule }, { kind: "component", type: i1$3.Dialog, selector: "p-dialog", inputs: ["hostName", "header", "draggable", "resizable", "contentStyle", "contentStyleClass", "modal", "closeOnEscape", "dismissableMask", "rtl", "closable", "breakpoints", "styleClass", "maskStyleClass", "maskStyle", "showHeader", "blockScroll", "autoZIndex", "baseZIndex", "minX", "minY", "focusOnShow", "maximizable", "keepInViewport", "focusTrap", "transitionOptions", "maskMotionOptions", "motionOptions", "closeIcon", "closeAriaLabel", "closeTabindex", "minimizeIcon", "maximizeIcon", "closeButtonProps", "maximizeButtonProps", "visible", "style", "position", "role", "appendTo", "content", "contentTemplate", "footerTemplate", "closeIconTemplate", "maximizeIconTemplate", "minimizeIconTemplate", "headlessTemplate"], outputs: ["onShow", "onHide", "visibleChange", "onResizeInit", "onResizeEnd", "onDragEnd", "onMaximize"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsPageComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-foundation-contacts-page', standalone: true, imports: [FormsModule, DialogModule, PaginationComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">DIRECTORIO</p>\n    <h1>{{ title }}</h1>\n    <p class=\"heading-subtitle\">Datos maestros compartidos por todos los productos Nemkit.</p>\n  </div>\n  @if (editable) {\n    <button class=\"button button-primary\" type=\"button\" (click)=\"openCreate()\">\n      <i class=\"pi pi-plus\"></i> Nuevo {{ singular }}\n    </button>\n  }\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <label class=\"form-field\">\n      <span>Buscar</span>\n      <input type=\"search\" [(ngModel)]=\"search\" name=\"search\" placeholder=\"Nombre, documento, tel\u00E9fono o c\u00F3digo\" (keyup.enter)=\"applySearch()\" />\n    </label>\n    <label class=\"form-field\">\n      <span>Estado</span>\n      <select [(ngModel)]=\"status\" name=\"status\" (change)=\"applySearch()\">\n        <option value=\"all\">Todos</option>\n        <option value=\"active\">Activos</option>\n        <option value=\"inactive\">Inactivos</option>\n      </select>\n    </label>\n    <button class=\"button button-primary\" type=\"button\" (click)=\"applySearch()\">\n      <i class=\"pi pi-search\"></i> Buscar\n    </button>\n    <button class=\"icon-button\" type=\"button\" title=\"Actualizar\" aria-label=\"Actualizar\" (click)=\"load()\">\n      <i class=\"pi pi-refresh\"></i>\n    </button>\n  </div>\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\"><i class=\"pi pi-spin pi-spinner\"></i><span>Cargando {{ title.toLowerCase() }}\u2026</span></div>\n  } @else if (contacts().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th>NOMBRE</th>\n            <th>DOCUMENTO</th>\n            <th>TEL\u00C9FONO</th>\n            <th>CORREO</th>\n            <th>ESTADO</th>\n            @if (editable) { <th>ACCIONES</th> }\n          </tr>\n        </thead>\n        <tbody>\n          @for (contact of contacts(); track contact.id) {\n            <tr>\n              <td data-label=\"Nombre\"><strong>{{ contact.name }}</strong><small class=\"table-subtext\">{{ contact.code }}</small></td>\n              <td data-label=\"Documento\">{{ contact.documentNumber || \"\u2014\" }}</td>\n              <td data-label=\"Tel\u00E9fono\">{{ contact.phone || \"\u2014\" }}</td>\n              <td data-label=\"Correo\">{{ contact.email || \"\u2014\" }}</td>\n              <td data-label=\"Estado\">\n                <span class=\"document-status\" [class.document-status--void]=\"contact.status !== 'active'\">\n                  <i [class]=\"contact.status === 'active' ? 'pi pi-check-circle' : 'pi pi-ban'\"></i>\n                  {{ contact.status === 'active' ? 'Activo' : 'Inactivo' }}\n                </span>\n              </td>\n              @if (editable) {\n                <td data-label=\"Acciones\">\n                  <div class=\"contact-actions\">\n                    <button class=\"icon-button\" type=\"button\" title=\"Editar\" aria-label=\"Editar\" (click)=\"openEdit(contact)\"><i class=\"pi pi-pencil\"></i></button>\n                    <button class=\"icon-button\" type=\"button\" [title]=\"contact.status === 'active' ? 'Desactivar' : 'Activar'\" [attr.aria-label]=\"contact.status === 'active' ? 'Desactivar' : 'Activar'\" (click)=\"toggleStatus(contact)\">\n                      <i [class]=\"contact.status === 'active' ? 'pi pi-ban' : 'pi pi-check'\"></i>\n                    </button>\n                  </div>\n                </td>\n              }\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" (pageChange)=\"goToPage($event)\" />\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-users\"></i></span>\n      <strong>A\u00FAn no hay {{ title.toLowerCase() }}</strong>\n      <p>Registra el primero para empezar a operar.</p>\n      @if (editable) {\n        <button class=\"button button-primary button-small\" type=\"button\" (click)=\"openCreate()\"><i class=\"pi pi-plus\"></i> Registrar {{ singular }}</button>\n      }\n    </div>\n  }\n</section>\n\n<p-dialog [visible]=\"dialogOpen()\" (visibleChange)=\"dialogOpen.set($event)\" [modal]=\"true\" [style]=\"{ width: 'min(96vw, 620px)' }\" [header]=\"editingId() ? 'Editar ' + singular : 'Nuevo ' + singular\">\n  <div class=\"contact-form\">\n    <label class=\"form-field form-field--wide\"><span>Nombre completo *</span><input [(ngModel)]=\"form.name\" name=\"name\" maxlength=\"120\" /></label>\n    <label class=\"form-field\"><span>Documento *</span><input [(ngModel)]=\"form.documentNumber\" name=\"documentNumber\" maxlength=\"40\" /></label>\n    <label class=\"form-field\"><span>Tel\u00E9fono{{ kind() === 'customers' ? ' *' : '' }}</span><input [(ngModel)]=\"form.phone\" name=\"phone\" maxlength=\"20\" /></label>\n    <label class=\"form-field\"><span>Correo</span><input [(ngModel)]=\"form.email\" name=\"email\" type=\"email\" maxlength=\"254\" /></label>\n    <label class=\"form-field form-field--wide\"><span>Direcci\u00F3n</span><input [(ngModel)]=\"form.address\" name=\"address\" maxlength=\"300\" /></label>\n  </div>\n  <div class=\"dialog-actions\">\n    <button class=\"button button-secondary\" type=\"button\" (click)=\"dialogOpen.set(false)\">Cancelar</button>\n    <button class=\"button button-primary\" type=\"button\" [disabled]=\"saving()\" (click)=\"save()\">\n      <i class=\"pi\" [class.pi-spin]=\"saving()\" [class.pi-spinner]=\"saving()\" [class.pi-check]=\"!saving()\"></i>\n      {{ saving() ? 'Guardando\u2026' : 'Guardar' }}\n    </button>\n  </div>\n</p-dialog>\n", styles: [".contact-actions{display:flex;gap:4px}.contact-form{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:12px;padding:4px 0 8px}.contact-form .form-field{display:flex;flex-direction:column;gap:5px}.contact-form .form-field--wide{grid-column:1 / -1}.contact-form input{width:100%}@media(max-width:640px){.contact-form{grid-template-columns:1fr}}\n"] }]
        }], propDecorators: { kind: [{ type: i0.Input, args: [{ isSignal: true, alias: "kind", required: false }] }] } });

class ContactsOverviewPageComponent {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsOverviewPageComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: ContactsOverviewPageComponent, isStandalone: true, selector: "app-foundation-contacts-overview-page", ngImport: i0, template: "<app-foundation-contacts-page kind=\"contacts\" />\n", dependencies: [{ kind: "component", type: ContactsPageComponent, selector: "app-foundation-contacts-page", inputs: ["kind"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ContactsOverviewPageComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-foundation-contacts-overview-page', standalone: true, imports: [ContactsPageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<app-foundation-contacts-page kind=\"contacts\" />\n" }]
        }] });

class CustomersPageComponent {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CustomersPageComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: CustomersPageComponent, isStandalone: true, selector: "app-foundation-customers-page", ngImport: i0, template: "<app-foundation-contacts-page kind=\"customers\" />\n", dependencies: [{ kind: "component", type: ContactsPageComponent, selector: "app-foundation-contacts-page", inputs: ["kind"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CustomersPageComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-foundation-customers-page', standalone: true, imports: [ContactsPageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<app-foundation-contacts-page kind=\"customers\" />\n" }]
        }] });

class SuppliersPageComponent {
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuppliersPageComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "14.0.0", version: "21.2.27", type: SuppliersPageComponent, isStandalone: true, selector: "app-foundation-suppliers-page", ngImport: i0, template: "<app-foundation-contacts-page kind=\"suppliers\" />\n", dependencies: [{ kind: "component", type: ContactsPageComponent, selector: "app-foundation-contacts-page", inputs: ["kind"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: SuppliersPageComponent, decorators: [{
            type: Component,
            args: [{ selector: 'app-foundation-suppliers-page', standalone: true, imports: [ContactsPageComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<app-foundation-contacts-page kind=\"suppliers\" />\n" }]
        }] });

/**
 * Rutas relativas para montar el directorio transversal dentro del espacio de
 * cualquier producto. El producto solo las agrega a sus rutas de rol.
 */
const foundationContactsRoutes = [
    { path: 'customers', component: CustomersPageComponent },
    { path: 'suppliers', component: SuppliersPageComponent },
    { path: 'contacts', component: ContactsOverviewPageComponent },
];

const CASH_WITHDRAWAL_REASONS = [
    { value: 'owner_withdrawal', label: 'Retiro del propietario' },
    { value: 'petty_cash', label: 'Caja menor' },
    { value: 'operating_expense', label: 'Gasto operativo' },
    { value: 'supplier_payment', label: 'Pago a proveedor' },
    { value: 'salary_advance', label: 'Adelanto de nómina' },
    { value: 'other', label: 'Otro' },
];
const CASH_WITHDRAWAL_METHODS = [
    { value: 'cash', label: 'Efectivo' },
    { value: 'transfer', label: 'Transferencia' },
    { value: 'nequi', label: 'Nequi' },
    { value: 'daviplata', label: 'Daviplata' },
    { value: 'card', label: 'Tarjeta' },
];
class CashWithdrawalsService {
    api = inject(ApiService);
    list(filters) {
        return this.api.list('/foundation/cash-withdrawals', {
            from: filters.from,
            to: filters.to,
            reason: filters.reason || undefined,
            page: filters.page,
            limit: filters.limit,
        });
    }
    summary(from, to) {
        return this.api.get('/foundation/cash-withdrawals/summary', { from, to });
    }
    create(payload) {
        return this.api.post('/foundation/cash-withdrawals', payload);
    }
    remove(id) {
        return this.api.delete(`/foundation/cash-withdrawals/${id}`);
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CashWithdrawalsService, deps: [], target: i0.ɵɵFactoryTarget.Injectable });
    static ɵprov = i0.ɵɵngDeclareInjectable({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CashWithdrawalsService, providedIn: 'root' });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CashWithdrawalsService, decorators: [{
            type: Injectable,
            args: [{ providedIn: 'root' }]
        }] });

class CashWithdrawalsPageComponent {
    pageSize = DEFAULT_PAGE_SIZE;
    reasons = CASH_WITHDRAWAL_REASONS;
    methods = CASH_WITHDRAWAL_METHODS;
    service = inject(CashWithdrawalsService);
    confirm = inject(ConfirmService);
    notifications = inject(NotificationService);
    formBuilder = inject(NonNullableFormBuilder);
    destroyRef = inject(DestroyRef);
    records = signal([], ...(ngDevMode ? [{ debugName: "records" }] : /* istanbul ignore next */ []));
    summary = signal(null, ...(ngDevMode ? [{ debugName: "summary" }] : /* istanbul ignore next */ []));
    loading = signal(true, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    saving = signal(false, ...(ngDevMode ? [{ debugName: "saving" }] : /* istanbul ignore next */ []));
    page = signal(1, ...(ngDevMode ? [{ debugName: "page" }] : /* istanbul ignore next */ []));
    total = signal(0, ...(ngDevMode ? [{ debugName: "total" }] : /* istanbul ignore next */ []));
    dialogOpen = signal(false, ...(ngDevMode ? [{ debugName: "dialogOpen" }] : /* istanbul ignore next */ []));
    from = this.monthStart();
    to = this.today();
    reason = "";
    dateError = signal(false, ...(ngDevMode ? [{ debugName: "dateError" }] : /* istanbul ignore next */ []));
    form = this.formBuilder.group({
        amount: [0, [Validators.required, Validators.min(0.01)]],
        date: [this.today(), Validators.required],
        reason: ["owner_withdrawal", Validators.required],
        beneficiary: [""],
        method: ["cash"],
        reference: [""],
        notes: [""],
    });
    ngOnInit() {
        this.load();
    }
    load() {
        if (!this.validRange()) {
            this.dateError.set(true);
            return;
        }
        this.dateError.set(false);
        this.loading.set(true);
        this.service
            .list({ from: this.from, to: this.to, reason: this.reason, page: this.page(), limit: this.pageSize })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: (response) => {
                const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
                if (this.page() > totalPages) {
                    this.page.set(totalPages);
                    this.load();
                    return;
                }
                this.records.set(response.data ?? []);
                this.total.set(response.pagination?.total ?? response.data.length);
                this.loading.set(false);
            },
            error: () => this.loading.set(false),
        });
        this.service
            .summary(this.from, this.to)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: (response) => this.summary.set(response.data),
            error: () => this.summary.set(null),
        });
    }
    applyFilters() {
        this.page.set(1);
        this.load();
    }
    goToPage(page) {
        this.page.set(page);
        this.load();
    }
    openForm() {
        this.form.reset({
            amount: 0,
            date: this.today(),
            reason: "owner_withdrawal",
            beneficiary: "",
            method: "cash",
            reference: "",
            notes: "",
        });
        this.dialogOpen.set(true);
    }
    save() {
        if (this.form.invalid) {
            this.form.markAllAsTouched();
            return;
        }
        const value = this.form.getRawValue();
        this.saving.set(true);
        this.service
            .create({
            date: value.date,
            amount: Number(value.amount),
            reason: value.reason,
            beneficiary: value.beneficiary.trim(),
            method: value.method,
            reference: value.reference.trim(),
            notes: value.notes.trim(),
        })
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: () => {
                this.saving.set(false);
                this.dialogOpen.set(false);
                this.notifications.success("Retiro registrado", "No afecta ventas ni utilidad bruta.");
                this.load();
            },
            error: () => this.saving.set(false),
        });
    }
    async cancel(withdrawal) {
        const confirmed = await this.confirm.ask({
            title: "Anular retiro",
            message: `Se anulará el retiro de ${formatCurrency(withdrawal.amount)}. No afecta ventas ni utilidad bruta; el registro se conserva para auditoría.`,
            confirmLabel: "Anular retiro",
            severity: "danger",
        });
        if (!confirmed)
            return;
        this.service
            .remove(withdrawal.id)
            .pipe(takeUntilDestroyed(this.destroyRef))
            .subscribe({
            next: () => {
                this.notifications.success("Retiro anulado");
                this.load();
            },
        });
    }
    formatMoney(value) {
        return formatCurrency(value);
    }
    reasonLabel(reason) {
        return CASH_WITHDRAWAL_REASONS.find((item) => item.value === reason)?.label ?? reason;
    }
    methodLabel(method) {
        return CASH_WITHDRAWAL_METHODS.find((item) => item.value === method)?.label ?? method;
    }
    validRange() {
        return Boolean(this.from && this.to && this.from <= this.to);
    }
    today() {
        return this.dateString(new Date());
    }
    monthStart() {
        const now = new Date();
        return this.dateString(new Date(now.getFullYear(), now.getMonth(), 1));
    }
    dateString(date) {
        const month = String(date.getMonth() + 1).padStart(2, "0");
        const day = String(date.getDate()).padStart(2, "0");
        return `${date.getFullYear()}-${month}-${day}`;
    }
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CashWithdrawalsPageComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: CashWithdrawalsPageComponent, isStandalone: true, selector: "app-foundation-cash-withdrawals", ngImport: i0, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">CONTROL DE CAJA</p>\n    <h1>Retiros</h1>\n    <p class=\"heading-subtitle\">\n      Registra el dinero que sale de la caja. No afecta ventas ni utilidad bruta.\n    </p>\n  </div>\n  <button class=\"button button-primary\" (click)=\"openForm()\">\n    <i class=\"pi pi-plus\"></i> Registrar retiro\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <label class=\"form-field\"><span>Desde</span><input type=\"date\" [(ngModel)]=\"from\" name=\"from\" /></label>\n    <label class=\"form-field\"><span>Hasta</span><input type=\"date\" [(ngModel)]=\"to\" name=\"to\" /></label>\n    <label class=\"form-field\">\n      <span>Motivo</span>\n      <select [(ngModel)]=\"reason\" name=\"reason\">\n        <option value=\"\">Todos</option>\n        @for (item of reasons; track item.value) {\n          <option [value]=\"item.value\">{{ item.label }}</option>\n        }\n      </select>\n    </label>\n    <button class=\"button button-primary\" (click)=\"applyFilters()\"><i class=\"pi pi-filter\"></i> Aplicar</button>\n    <button class=\"icon-button\" title=\"Actualizar\" aria-label=\"Actualizar\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i></button>\n  </div>\n\n  @if (dateError()) {\n    <p class=\"report-date-error\">Selecciona un rango v\u00E1lido. La fecha inicial debe ser anterior o igual a la final.</p>\n  }\n\n  @if (summary(); as totals) {\n    <div class=\"report-summary\">\n      <article><small>Total retirado</small><strong>{{ formatMoney(totals.totals.total) }}</strong></article>\n      <article><small>Retiros</small><strong>{{ totals.totals.count | number }}</strong></article>\n      <article><small>Promedio</small><strong>{{ formatMoney(totals.totals.average) }}</strong></article>\n      @for (reasonRow of totals.byReason; track reasonRow.reason) {\n        <article>\n          <small>{{ reasonRow.label }}</small>\n          <strong>{{ formatMoney(reasonRow.total) }}</strong>\n        </article>\n      }\n    </div>\n  }\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\" aria-live=\"polite\">\n      <i class=\"pi pi-spin pi-spinner\"></i><span>Cargando retiros\u2026</span>\n    </div>\n  } @else if (records().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th>FECHA</th>\n            <th>MONTO</th>\n            <th>MOTIVO</th>\n            <th>BENEFICIARIO</th>\n            <th>M\u00C9TODO</th>\n            <th>REGISTRADO POR</th>\n            <th></th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (withdrawal of records(); track withdrawal.id) {\n            <tr>\n              <td data-label=\"Fecha\">\n                <strong>{{ withdrawal.date | date: \"d MMM yyyy\" : \"\" : \"es-CO\" }}</strong>\n              </td>\n              <td data-label=\"Monto\"><strong>{{ formatMoney(withdrawal.amount) }}</strong></td>\n              <td data-label=\"Motivo\">{{ reasonLabel(withdrawal.reason) }}</td>\n              <td data-label=\"Beneficiario\">{{ withdrawal.beneficiary || \"\u2014\" }}</td>\n              <td data-label=\"M\u00E9todo\">{{ methodLabel(withdrawal.method) }}</td>\n              <td data-label=\"Registrado por\">\n                {{ withdrawal.recordedBySnapshot?.name || \"\u2014\" }}\n                @if (withdrawal.reference) {\n                  <small class=\"table-subtext\">{{ withdrawal.reference }}</small>\n                }\n              </td>\n              <td class=\"row-actions\" data-label=\"Acciones\">\n                <button class=\"icon-button\" title=\"Anular retiro\" aria-label=\"Anular retiro\" (click)=\"cancel(withdrawal)\">\n                  <i class=\"pi pi-ban\"></i>\n                </button>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" itemLabel=\"retiros\" (pageChange)=\"goToPage($event)\" />\n    <p class=\"table-footer-note\">Los retiros no modifican ventas, compras ni utilidad bruta.</p>\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-wallet\"></i></span>\n      <strong>A\u00FAn no hay retiros en este per\u00EDodo</strong>\n      <p>Registra el dinero que sacas de la caja para llevarlo con trazabilidad.</p>\n      <button class=\"button button-primary button-small\" (click)=\"openForm()\">\n        <i class=\"pi pi-plus\"></i> Registrar retiro\n      </button>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"dialog-backdrop\" (click)=\"dialogOpen.set(false)\">\n    <section\n      class=\"form-dialog form-dialog--narrow\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"withdrawal-dialog-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">SALIDA DE CAJA</p>\n          <h2 id=\"withdrawal-dialog-title\">Registrar retiro</h2>\n        </div>\n        <button class=\"icon-button\" aria-label=\"Cerrar\" (click)=\"dialogOpen.set(false)\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <form class=\"dialog-form\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n        <div class=\"form-grid\">\n          <label class=\"form-field\">\n            <span>Monto <b>*</b></span>\n            <input type=\"number\" min=\"0.01\" step=\"0.01\" formControlName=\"amount\" />\n          </label>\n          <label class=\"form-field\">\n            <span>Fecha <b>*</b></span>\n            <input type=\"date\" formControlName=\"date\" />\n          </label>\n          <label class=\"form-field\">\n            <span>Motivo <b>*</b></span>\n            <select formControlName=\"reason\">\n              @for (item of reasons; track item.value) {\n                <option [value]=\"item.value\">{{ item.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"form-field\">\n            <span>Beneficiario</span>\n            <input formControlName=\"beneficiary\" maxlength=\"120\" placeholder=\"Qui\u00E9n retira\" />\n          </label>\n          <label class=\"form-field\">\n            <span>M\u00E9todo</span>\n            <select formControlName=\"method\">\n              @for (item of methods; track item.value) {\n                <option [value]=\"item.value\">{{ item.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"form-field\">\n            <span>Referencia</span>\n            <input formControlName=\"reference\" maxlength=\"120\" placeholder=\"Opcional\" />\n          </label>\n          <label class=\"form-field form-field--wide\">\n            <span>Notas</span>\n            <textarea formControlName=\"notes\" rows=\"3\" maxlength=\"1000\" placeholder=\"Detalle opcional\"></textarea>\n          </label>\n        </div>\n        <p class=\"table-footer-note\">Este registro no afecta ventas, compras ni utilidad bruta.</p>\n        <div class=\"dialog-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"dialogOpen.set(false)\">Cancelar</button>\n          <button type=\"submit\" class=\"button button-primary\" [disabled]=\"saving()\">\n            @if (saving()) { <i class=\"pi pi-spin pi-spinner\"></i> } @else { <i class=\"pi pi-check\"></i> }\n            Guardar retiro\n          </button>\n        </div>\n      </form>\n    </section>\n  </div>\n}\n", styles: [":host{display:block}.filter-bar{flex-wrap:wrap;align-items:flex-end}.filter-bar .form-field{min-width:150px;flex:0 1 170px}.row-actions{width:1%;white-space:nowrap;justify-content:flex-end}.dialog-form .table-footer-note{padding:10px 0 0}.dialog-backdrop{position:fixed;z-index:80;inset:0;display:flex;align-items:center;justify-content:center;padding:22px;background:#27665073;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.form-dialog{width:min(100%,690px);max-height:min(90vh,850px);overflow-y:auto;border:1px solid var(--glass-border);border-radius:17px;background:var(--glass-bg-strong);box-shadow:var(--glass-shadow);-webkit-backdrop-filter:blur(var(--glass-blur));backdrop-filter:blur(var(--glass-blur))}.form-dialog--narrow{width:min(100%,480px)}.dialog-heading{position:sticky;z-index:2;top:0;display:flex;align-items:center;justify-content:space-between;padding:20px 23px 15px;border-bottom:1px solid var(--glass-border);background:var(--glass-bg-strong)}.dialog-form{padding:20px 23px 23px}.dialog-actions{display:flex;justify-content:flex-end;gap:8px;padding-top:14px}\n"], dependencies: [{ kind: "ngmodule", type: CommonModule }, { kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.NgSelectOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.ɵNgSelectMultipleOption, selector: "option", inputs: ["ngValue", "value"] }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NumberValueAccessor, selector: "input[type=number][formControlName],input[type=number][formControl],input[type=number][ngModel]" }, { kind: "directive", type: i1.SelectControlValueAccessor, selector: "select:not([multiple])[formControlName],select:not([multiple])[formControl],select:not([multiple])[ngModel]", inputs: ["compareWith"] }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.MinValidator, selector: "input[type=number][min][formControlName],input[type=number][min][formControl],input[type=number][min][ngModel]", inputs: ["min"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "ngmodule", type: ReactiveFormsModule }, { kind: "directive", type: i1.FormGroupDirective, selector: "[formGroup]", inputs: ["formGroup"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "directive", type: i1.FormControlName, selector: "[formControlName]", inputs: ["formControlName", "disabled", "ngModel"], outputs: ["ngModelChange"] }, { kind: "component", type: PaginationComponent, selector: "app-pagination", inputs: ["page", "pageSize", "totalItems", "itemLabel"], outputs: ["pageChange"] }, { kind: "pipe", type: i1$2.DecimalPipe, name: "number" }, { kind: "pipe", type: i1$2.DatePipe, name: "date" }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: CashWithdrawalsPageComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-foundation-cash-withdrawals", standalone: true, imports: [CommonModule, FormsModule, ReactiveFormsModule, PaginationComponent], changeDetection: ChangeDetectionStrategy.OnPush, template: "<div class=\"page-heading\">\n  <div>\n    <p class=\"eyebrow\">CONTROL DE CAJA</p>\n    <h1>Retiros</h1>\n    <p class=\"heading-subtitle\">\n      Registra el dinero que sale de la caja. No afecta ventas ni utilidad bruta.\n    </p>\n  </div>\n  <button class=\"button button-primary\" (click)=\"openForm()\">\n    <i class=\"pi pi-plus\"></i> Registrar retiro\n  </button>\n</div>\n\n<section class=\"panel\">\n  <div class=\"filter-bar\">\n    <label class=\"form-field\"><span>Desde</span><input type=\"date\" [(ngModel)]=\"from\" name=\"from\" /></label>\n    <label class=\"form-field\"><span>Hasta</span><input type=\"date\" [(ngModel)]=\"to\" name=\"to\" /></label>\n    <label class=\"form-field\">\n      <span>Motivo</span>\n      <select [(ngModel)]=\"reason\" name=\"reason\">\n        <option value=\"\">Todos</option>\n        @for (item of reasons; track item.value) {\n          <option [value]=\"item.value\">{{ item.label }}</option>\n        }\n      </select>\n    </label>\n    <button class=\"button button-primary\" (click)=\"applyFilters()\"><i class=\"pi pi-filter\"></i> Aplicar</button>\n    <button class=\"icon-button\" title=\"Actualizar\" aria-label=\"Actualizar\" (click)=\"load()\"><i class=\"pi pi-refresh\"></i></button>\n  </div>\n\n  @if (dateError()) {\n    <p class=\"report-date-error\">Selecciona un rango v\u00E1lido. La fecha inicial debe ser anterior o igual a la final.</p>\n  }\n\n  @if (summary(); as totals) {\n    <div class=\"report-summary\">\n      <article><small>Total retirado</small><strong>{{ formatMoney(totals.totals.total) }}</strong></article>\n      <article><small>Retiros</small><strong>{{ totals.totals.count | number }}</strong></article>\n      <article><small>Promedio</small><strong>{{ formatMoney(totals.totals.average) }}</strong></article>\n      @for (reasonRow of totals.byReason; track reasonRow.reason) {\n        <article>\n          <small>{{ reasonRow.label }}</small>\n          <strong>{{ formatMoney(reasonRow.total) }}</strong>\n        </article>\n      }\n    </div>\n  }\n\n  @if (loading()) {\n    <div class=\"loading-panel\" role=\"status\" aria-live=\"polite\">\n      <i class=\"pi pi-spin pi-spinner\"></i><span>Cargando retiros\u2026</span>\n    </div>\n  } @else if (records().length) {\n    <div class=\"table-scroll\">\n      <table class=\"inventory-table\">\n        <thead>\n          <tr>\n            <th>FECHA</th>\n            <th>MONTO</th>\n            <th>MOTIVO</th>\n            <th>BENEFICIARIO</th>\n            <th>M\u00C9TODO</th>\n            <th>REGISTRADO POR</th>\n            <th></th>\n          </tr>\n        </thead>\n        <tbody>\n          @for (withdrawal of records(); track withdrawal.id) {\n            <tr>\n              <td data-label=\"Fecha\">\n                <strong>{{ withdrawal.date | date: \"d MMM yyyy\" : \"\" : \"es-CO\" }}</strong>\n              </td>\n              <td data-label=\"Monto\"><strong>{{ formatMoney(withdrawal.amount) }}</strong></td>\n              <td data-label=\"Motivo\">{{ reasonLabel(withdrawal.reason) }}</td>\n              <td data-label=\"Beneficiario\">{{ withdrawal.beneficiary || \"\u2014\" }}</td>\n              <td data-label=\"M\u00E9todo\">{{ methodLabel(withdrawal.method) }}</td>\n              <td data-label=\"Registrado por\">\n                {{ withdrawal.recordedBySnapshot?.name || \"\u2014\" }}\n                @if (withdrawal.reference) {\n                  <small class=\"table-subtext\">{{ withdrawal.reference }}</small>\n                }\n              </td>\n              <td class=\"row-actions\" data-label=\"Acciones\">\n                <button class=\"icon-button\" title=\"Anular retiro\" aria-label=\"Anular retiro\" (click)=\"cancel(withdrawal)\">\n                  <i class=\"pi pi-ban\"></i>\n                </button>\n              </td>\n            </tr>\n          }\n        </tbody>\n      </table>\n    </div>\n    <app-pagination [page]=\"page()\" [pageSize]=\"pageSize\" [totalItems]=\"total()\" itemLabel=\"retiros\" (pageChange)=\"goToPage($event)\" />\n    <p class=\"table-footer-note\">Los retiros no modifican ventas, compras ni utilidad bruta.</p>\n  } @else {\n    <div class=\"empty-state\">\n      <span class=\"empty-icon\"><i class=\"pi pi-wallet\"></i></span>\n      <strong>A\u00FAn no hay retiros en este per\u00EDodo</strong>\n      <p>Registra el dinero que sacas de la caja para llevarlo con trazabilidad.</p>\n      <button class=\"button button-primary button-small\" (click)=\"openForm()\">\n        <i class=\"pi pi-plus\"></i> Registrar retiro\n      </button>\n    </div>\n  }\n</section>\n\n@if (dialogOpen()) {\n  <div class=\"dialog-backdrop\" (click)=\"dialogOpen.set(false)\">\n    <section\n      class=\"form-dialog form-dialog--narrow\"\n      role=\"dialog\"\n      aria-modal=\"true\"\n      aria-labelledby=\"withdrawal-dialog-title\"\n      (click)=\"$event.stopPropagation()\"\n    >\n      <div class=\"dialog-heading\">\n        <div>\n          <p class=\"eyebrow\">SALIDA DE CAJA</p>\n          <h2 id=\"withdrawal-dialog-title\">Registrar retiro</h2>\n        </div>\n        <button class=\"icon-button\" aria-label=\"Cerrar\" (click)=\"dialogOpen.set(false)\">\n          <i class=\"pi pi-times\"></i>\n        </button>\n      </div>\n\n      <form class=\"dialog-form\" [formGroup]=\"form\" (ngSubmit)=\"save()\">\n        <div class=\"form-grid\">\n          <label class=\"form-field\">\n            <span>Monto <b>*</b></span>\n            <input type=\"number\" min=\"0.01\" step=\"0.01\" formControlName=\"amount\" />\n          </label>\n          <label class=\"form-field\">\n            <span>Fecha <b>*</b></span>\n            <input type=\"date\" formControlName=\"date\" />\n          </label>\n          <label class=\"form-field\">\n            <span>Motivo <b>*</b></span>\n            <select formControlName=\"reason\">\n              @for (item of reasons; track item.value) {\n                <option [value]=\"item.value\">{{ item.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"form-field\">\n            <span>Beneficiario</span>\n            <input formControlName=\"beneficiary\" maxlength=\"120\" placeholder=\"Qui\u00E9n retira\" />\n          </label>\n          <label class=\"form-field\">\n            <span>M\u00E9todo</span>\n            <select formControlName=\"method\">\n              @for (item of methods; track item.value) {\n                <option [value]=\"item.value\">{{ item.label }}</option>\n              }\n            </select>\n          </label>\n          <label class=\"form-field\">\n            <span>Referencia</span>\n            <input formControlName=\"reference\" maxlength=\"120\" placeholder=\"Opcional\" />\n          </label>\n          <label class=\"form-field form-field--wide\">\n            <span>Notas</span>\n            <textarea formControlName=\"notes\" rows=\"3\" maxlength=\"1000\" placeholder=\"Detalle opcional\"></textarea>\n          </label>\n        </div>\n        <p class=\"table-footer-note\">Este registro no afecta ventas, compras ni utilidad bruta.</p>\n        <div class=\"dialog-actions\">\n          <button type=\"button\" class=\"button button-secondary\" (click)=\"dialogOpen.set(false)\">Cancelar</button>\n          <button type=\"submit\" class=\"button button-primary\" [disabled]=\"saving()\">\n            @if (saving()) { <i class=\"pi pi-spin pi-spinner\"></i> } @else { <i class=\"pi pi-check\"></i> }\n            Guardar retiro\n          </button>\n        </div>\n      </form>\n    </section>\n  </div>\n}\n", styles: [":host{display:block}.filter-bar{flex-wrap:wrap;align-items:flex-end}.filter-bar .form-field{min-width:150px;flex:0 1 170px}.row-actions{width:1%;white-space:nowrap;justify-content:flex-end}.dialog-form .table-footer-note{padding:10px 0 0}.dialog-backdrop{position:fixed;z-index:80;inset:0;display:flex;align-items:center;justify-content:center;padding:22px;background:#27665073;-webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px)}.form-dialog{width:min(100%,690px);max-height:min(90vh,850px);overflow-y:auto;border:1px solid var(--glass-border);border-radius:17px;background:var(--glass-bg-strong);box-shadow:var(--glass-shadow);-webkit-backdrop-filter:blur(var(--glass-blur));backdrop-filter:blur(var(--glass-blur))}.form-dialog--narrow{width:min(100%,480px)}.dialog-heading{position:sticky;z-index:2;top:0;display:flex;align-items:center;justify-content:space-between;padding:20px 23px 15px;border-bottom:1px solid var(--glass-border);background:var(--glass-bg-strong)}.dialog-form{padding:20px 23px 23px}.dialog-actions{display:flex;justify-content:flex-end;gap:8px;padding-top:14px}\n"] }]
        }] });

/** Ruta relativa para montar los retiros de caja en cualquier producto. */
const foundationCashWithdrawalsRoutes = [
    { path: 'cash-withdrawals', component: CashWithdrawalsPageComponent },
];

// Configuración del producto y providers del foundation.

/**
 * Generated bundle index. Do not edit.
 */

export { ApiService, ApplicationShellComponent, AuthStore, BARCODE_CAMERA_FORMATS, BARCODE_SENSITIVITIES, BackendEndpointService, BackendStatusTagComponent, BarcodeCameraBarComponent, BarcodeCameraService, BarcodeConfigDialogComponent, BarcodeConfigService, BarcodeDiscoveryBannerComponent, BarcodeDispatcherService, BarcodeOverlaysComponent, BarcodeScanToolsComponent, BarcodeScannerService, BarcodeStatusComponent, BarcodeToolsService, BillingService, BusinessProfileSectionComponent, CANCEL_REASONS, CASH_WITHDRAWAL_METHODS, CASH_WITHDRAWAL_REASONS, CancelOrderDialogComponent, CashWithdrawalsPageComponent, CashWithdrawalsService, ConfirmDialogComponent, ConfirmService, ContactsOverviewPageComponent, ContactsPageComponent, ContactsService, ContentLoaderComponent, CustomersPageComponent, DEFAULT_PAGE_SIZE, EMPTY_SCAN, EmployeeLoginComponent, EndpointBalancer, FAILOVER_ATTEMPTED, FOUNDATION_CONFIG, FOUNDATION_PRODUCT_PRESETS, FeedbackComponent, FeedbackInboxComponent, LegalConsentCardComponent, LegalDocumentComponent, LegalService, LimitsService, LoadingBarComponent, LoadingService, LoginComponent, NEMKIT_PRIMARY_PALETTES, NotificationService, PROBES_TO_RETURN, PaginationComponent, PlanLimitBannerComponent, PlatformSecurityService, PlatformService, ProfileComponent, RegisterComponent, RoleHomeService, SILENT_AUTH_CONTEXT, SKIP_AUTH, SKIP_ERROR_TOAST, SKIP_LOADING, SecurityAuditComponent, SecurityBlockedEmailsComponent, SecurityBlockedIpsComponent, SecurityCountriesComponent, SecurityExceptionsComponent, SecuritySummaryComponent, SuperadminCompaniesComponent, SuperadminCompanyDetailComponent, SuperadminDashboardComponent, SuperadminEmployeesComponent, SuperadminPaymentsComponent, SuperadminSecurityComponent, SuperadminShellComponent, SuperadminUserDetailComponent, SuperadminUsersComponent, SuppliersPageComponent, ToastComponent, TurnstileWidgetComponent, VerifyEmailComponent, authGuard, authInterceptor, cancelReasonLabel, createFoundationAuthRoutes, createFoundationLegalRoutes, createNemkitPreset, errorInterceptor, failoverInterceptor, formatCurrency, formatDuration, formatDurationShort, formatLegalDate, foundationAuthRoutes, foundationCashWithdrawalsRoutes, foundationContactsRoutes, foundationFeedbackRoutes, foundationLegalRoutes, foundationProfileRoutes, homeForRoles, loadingInterceptor, nextScan, platformRoutes, primaryRole, primengSpanish, provideFoundationHttp, provideFoundationLocale, provideFoundationWeb, provideNemkitPrimeNG, roleGuard, rootRedirectGuard, shouldRetryOnOtherNode, superadminGuard };
//# sourceMappingURL=nemkit-foundation-web.mjs.map
