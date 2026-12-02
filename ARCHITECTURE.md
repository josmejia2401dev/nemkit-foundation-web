# Arquitectura de `nemkit-foundation-web`

Librería Angular 19 standalone que concentra la base transversal de los productos Nemkit: autenticación, perfil, feedback, legal, plataforma, layout, HTTP, barcode y sistema visual.

## Capas

| Capa | Ruta | Responsabilidad |
| --- | --- | --- |
| Config | `src/lib/config` | Providers, presets de producto y configuración de runtime. |
| Core | `src/lib/core` | HTTP, interceptores, guards, stores, servicios, barcode (infraestructura) y UI de PrimeNG. |
| Foundation | `src/lib/foundation` | Auth, perfil, feedback, legal, layout y plataforma superadmin. |
| Shared | `src/lib/shared` | Componentes presentacionales, barcode UI, utilidades y diálogos reutilizables. |
| Styles | `src/styles` | Tokens, base, layout, componentes, features y responsive. |

## Aliases

El `tsconfig.json` define rutas estables para código que compile dentro del mismo proyecto:

- `@foundation/config/*`
- `@foundation/core/*`
- `@foundation/foundation/*`
- `@foundation/shared/*`

`ng-packagr` no inlinea path mappings en el FESM publicado, por lo que `src/lib` conserva imports relativos internos para que el bundle resuelva en los frontends. Los aliases quedan disponibles para código auxiliar o pruebas que no formen parte del bundle de la librería. Los consumidores siguen importando desde `@nemkit/foundation-web`.

## Componentes

- Standalone, `ChangeDetectionStrategy.OnPush` y `inject()`.
- `input()` / `output()` / `computed()` / `signal()` en componentes nuevos o migrados.
- Plantilla y estilos en archivos separados (`*.component.html`, `*.component.css`); el CSS propio solo cuando el componente lo necesita.
- Control de flujo nativo (`@if`, `@for` con `track`, `@switch`).
- Micro-componentes con una responsabilidad; los diálogos y tarjetas del perfil se extraen cuando el contenedor crece.

## Sistema visual

- `tokens.css`: paleta base oscura y escala de superficies.
- `tokens-semantic.css`: capa estable `--color-*`, `--glass-*`, `--space-*` y `--radius-*`; incluye la preparación de `data-theme="light"`.
- `foundation.css`: orden de carga de tokens, base, componentes, layout y features.
- Liquid Glass: solo en navegación y capas flotantes (`sidebar`, `topbar`, `mobile-tab-bar`, diálogos), con `backdrop-filter`, borde/reflejo sutil, fallback `@supports` y respeto a `prefers-reduced-motion`.
- Las tablas densas y bloques de lectura usan superficies opacas para preservar contraste.

## Accesibilidad y móvil

- Objetivos táctiles mínimos de 44×44 en punteros gruesos.
- `env(safe-area-inset-*)` en shell, tabs y diálogos.
- Foco visible global y enlace "Saltar al contenido".
- Diálogos con `role="dialog"`, `aria-modal` y etiquetas `aria-labelledby`.
- `prefers-reduced-motion` desactiva animaciones no esenciales.

## Rutas y exports

- `createFoundationAuthRoutes`, `createFoundationLegalRoutes`, `platformRoutes` y `foundationProfileRoutes` se componen desde cada producto.
- `src/public-api.ts` es el contrato público de la librería; los subcomponentes internos de perfil/auditoría no se exportan.
- `ng-package.json` publica `src/public-api.ts` y copia `src/styles/**/*.css` a `dist/styles`.

## Verificación

- `npx ng build` compila la librería en modo Ivy partial.
- Los productos consumen el paquete por git con el `dist` versionado; tras un cambio de API hay que subir el pin en cada frontend.
