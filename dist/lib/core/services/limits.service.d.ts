import { Observable } from "rxjs";
import * as i0 from "@angular/core";
export type LimitKey = string;
export type LimitPeriod = "total" | "month";
export interface LimitStatus {
    max: number;
    used: number;
    remaining: number;
    period: LimitPeriod;
}
export interface PlanInfo {
    code: string;
    name: string;
    price: number;
    currency: string;
    description?: string;
    available?: boolean;
}
export interface PlanCatalogEntry extends PlanInfo {
    limits: Record<string, {
        max: number;
        period: LimitPeriod;
    }>;
    caps?: Record<string, number>;
    features?: Record<string, number | boolean | string>;
}
export interface LimitUsage {
    plan: PlanInfo;
    period: string;
    limits: Record<string, LimitStatus>;
    caps?: Record<string, number>;
    features?: Record<string, number | boolean | string>;
}
export declare class LimitsService {
    private api;
    readonly usage: import("@angular/core").WritableSignal<LimitUsage | null>;
    readonly plans: import("@angular/core").WritableSignal<PlanCatalogEntry[]>;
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
    static ɵfac: i0.ɵɵFactoryDeclaration<LimitsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<LimitsService>;
}
