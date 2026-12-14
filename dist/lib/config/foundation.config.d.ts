import { EnvironmentProviders, InjectionToken } from "@angular/core";
import { ApiEndpointConfig } from "../core/http/backend-endpoint.policy";
export type FoundationProductId = "inventory" | "restaurant" | "notify";
export interface FoundationAuthPageCopy {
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
export interface FoundationRegisterCopy extends FoundationAuthPageCopy {
    companyLabel: string;
    companyPlaceholder: string;
}
export interface FoundationProductPreset {
    id: FoundationProductId;
    name: string;
    /** Etiqueta corta del producto: INVENTARIO, RESTAURANTE, NOTIFICACIONES. */
    brandLabel: string;
    /** Icono público usado por las pantallas de autenticación y el shell. */
    brandMark: string;
    accent: "green" | "amber" | "blue";
    businessType?: "retail" | "restaurant";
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
export interface FoundationRuntimeConfig {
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
export interface FoundationSecurityConfig {
    turnstileSiteKey?: string;
    turnstileAction?: string;
}
export interface FoundationConfig {
    product: FoundationProductPreset;
    runtime: FoundationRuntimeConfig;
    security: FoundationSecurityConfig;
}
export type FoundationProductInput = {
    id: FoundationProductId;
} & Partial<Omit<FoundationProductPreset, "id" | "copy">> & {
    copy?: {
        login?: Partial<FoundationAuthPageCopy>;
        register?: Partial<FoundationRegisterCopy>;
    };
};
export interface FoundationWebOptions {
    product: FoundationProductInput;
    runtime: FoundationRuntimeConfig;
    security?: FoundationSecurityConfig;
}
export declare const FOUNDATION_CONFIG: InjectionToken<FoundationConfig>;
export declare const FOUNDATION_PRODUCT_PRESETS: Record<FoundationProductId, FoundationProductPreset>;
/** Configura el foundation compartido de un producto. */
export declare function provideFoundationWeb(options: FoundationWebOptions): EnvironmentProviders;
