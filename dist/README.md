# Nemkit Foundation Web

Foundation Angular compartido por los productos Nemkit. Concentra lo que no
cambia entre Inventory, Restaurant y Notify:

- Autenticación: login, registro, verificación por OTP y acceso de empleados.
- Perfil de empresa/empleado, feedback y plataforma de superadministrador.
- Layout (`ApplicationShell`), navegación, sidebar y barra superior.
- HTTP: `ApiService`, balanceador de nodos, interceptores de auth, errores,
  loading y failover.
- Sesión (`AuthStore`), límites del plan (`LimitsService`), facturación
  (`BillingService`), confirmaciones y notificaciones.
- Plan y límites en el perfil con catálogo de planes, features y diálogo
  **Pagar** con consignación Nequi y referencia del titular; historial «Mis pagos»
  para `ADMIN`.
- Panel superadmin con bandeja global de pagos (`/superadmin/payments`), filtros
  y detalle.
- Sistema visual compartido: tokens, base oscura, design system, auth, shell,
  tablas, formularios, estados y responsive.

## Instalación

```json
"@nemkit/foundation-web": "git+https://github.com/josmejia2401dev/nemkit-foundation-web.git#<sha>"
```

El paquete incluye `dist/` compilado; no requiere build en el proyecto que lo
consume.

## Uso

```ts
import {
  provideFoundationHttp,
  provideFoundationWeb,
  provideNemkitPrimeNG,
  createFoundationAuthRoutes,
  rootRedirectGuard,
} from "@nemkit/foundation-web";

export const appConfig: ApplicationConfig = {
  providers: [
    provideFoundationWeb({
      product: { id: "inventory" },
      runtime: {
        endpoints: environment.apiEndpoints,
        probeTimeoutMs: environment.probeTimeoutMs,
        coldStartTimeoutMs: environment.coldStartTimeoutMs,
        primaryRecheckMs: environment.primaryRecheckMs,
        tokenRefreshThresholdMs: environment.tokenRefreshThresholdMs,
      },
    }),
    provideFoundationHttp(),
    provideNemkitPrimeNG("green"),
  ],
};
```

```ts
export const routes: Routes = [
  ...createFoundationAuthRoutes({
    supportsEmailVerification: true,
    supportsEmployeeLogin: true,
  }),
  ...platformRoutes,
  ...productRoutes,
  { path: "", canActivate: [rootRedirectGuard], children: [] },
];
```

## Estilos

```css
@import "tailwindcss";
@import "primeicons/primeicons.css";
@import "@nemkit/foundation-web/styles/foundation.css";
@import "@nemkit/foundation-web/styles/accents/inventory.css";
```

Cada producto importa únicamente su acento y sus estilos de dominio.

## Scripts

- `npm run build`: compila la librería con ng-packagr en `dist/`.
- `npm run prepare`: compila solo si `dist/` no está versionado.
