import {
  EnvironmentProviders,
  InjectionToken,
  makeEnvironmentProviders,
} from "@angular/core";
import { ApiEndpointConfig } from "../core/http/backend-endpoint.policy";

export type KnownFoundationProductId = "inventory" | "restaurant" | "notify";
/** Ids conocidos o propios de un producto que extiende la base. */
export type FoundationProductId = KnownFoundationProductId | (string & {});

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
  /** Tipo de negocio del producto; null/undefined cuando el producto no maneja tipo (Gym, Notify). */
  businessType?: "retail" | "restaurant" | null;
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

export type FoundationProductInput = { id: FoundationProductId } & Partial<
  Omit<FoundationProductPreset, "id" | "copy">
> & {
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

export const FOUNDATION_CONFIG = new InjectionToken<FoundationConfig>(
  "FOUNDATION_CONFIG",
);

const INVENTORY_LOGIN: FoundationAuthPageCopy = {
  kicker: "ORDEN PARA CRECER",
  titleLead: "Tu inventario,",
  titleAccent: "en su mejor momento.",
  description:
    "Una forma más clara de cuidar cada producto, cada movimiento y cada decisión.",
  highlightLabel: "PRODUCTOS ACTIVOS",
  highlightValue: "Todo bajo control",
  footer: "MENOS DUDAS. MÁS VISIBILIDAD.",
  lead: "Acceso para administradores y propietarios del negocio.",
  cta: "Entrar a mi inventario",
  legal: "Un espacio tranquilo para llevar mejor tus cuentas.",
};

const RESTAURANT_LOGIN: FoundationAuthPageCopy = {
  ...INVENTORY_LOGIN,
  titleLead: "Tu restaurante,",
  cta: "Entrar a mi restaurante",
  highlightLabel: "SERVICIO EN MARCHA",
};

const NOTIFY_LOGIN: FoundationAuthPageCopy = {
  kicker: "COMUNICACIÓN SIN FRICCIÓN",
  titleLead: "Cada mensaje,",
  titleAccent: "directo a su bandeja.",
  description:
    "Email desde una sola API. Con historial, métricas y trazabilidad de cada entrega.",
  highlightLabel: "ENTREGAS EXITOSAS",
  highlightValue: "Todo bajo control",
  footer: "MENOS RUIDO. MÁS ALCANCE.",
  lead: "Acceso para administradores de la cuenta.",
  cta: "Entrar a mi panel",
  legal: "Comunicación confiable para tu plataforma.",
};

const INVENTORY_REGISTER: FoundationRegisterCopy = {
  kicker: "UN NUEVO COMIENZO",
  titleLead: "Más orden.",
  titleAccent: "Más espacio para crecer.",
  description:
    "Empieza hoy a entender tu inventario de un vistazo y tomar decisiones con calma.",
  highlightLabel: "UNA VISTA COMPLETA",
  highlightValue: "Todo conectado",
  footer: "TU NEGOCIO MERECE CLARIDAD.",
  lead: "Prepara tu espacio y lleva tu inventario con claridad.",
  cta: "Crear mi espacio",
  legal: "Al continuar, tu información queda protegida en tu espacio.",
  companyLabel: "Nombre de tu empresa",
  companyPlaceholder: "Mi negocio",
};

const RESTAURANT_REGISTER: FoundationRegisterCopy = {
  ...INVENTORY_REGISTER,
  description:
    "Empieza hoy a ordenar mesas, cocina y pedidos y tomar decisiones con calma.",
  lead: "Prepara tu espacio y lleva tu restaurante con claridad.",
};

const NOTIFY_REGISTER: FoundationRegisterCopy = {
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

export const FOUNDATION_PRODUCT_PRESETS: Record<
  KnownFoundationProductId,
  FoundationProductPreset
> = {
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

function mergeProduct(input: FoundationProductInput): FoundationProductPreset {
  const preset = Object.prototype.hasOwnProperty.call(FOUNDATION_PRODUCT_PRESETS, input.id)
    ? FOUNDATION_PRODUCT_PRESETS[input.id as KnownFoundationProductId]
    : FOUNDATION_PRODUCT_PRESETS.inventory;
  return {
    ...preset,
    ...input,
    copy: {
      login: { ...preset.copy.login, ...input.copy?.login },
      register: { ...preset.copy.register, ...input.copy?.register },
    },
  } as FoundationProductPreset;
}

/** Configura el foundation compartido de un producto. */
export function provideFoundationWeb(
  options: FoundationWebOptions,
): EnvironmentProviders {
  const config: FoundationConfig = {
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
