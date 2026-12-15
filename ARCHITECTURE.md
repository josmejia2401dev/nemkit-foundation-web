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
- `tokens-semantic.css`: capa estable `--nk-*` (identidad), `--color-*` (compatibilidad), `--glass-*`, `--space-*` y `--radius-*`. La base es **oscura única**; no existe variante clara.
- `foundation.css`: orden de carga de tokens, base, componentes, layout y features.
- Liquid Glass: solo en navegación y capas flotantes (`sidebar`, `topbar`, `mobile-tab-bar`, diálogos), con `backdrop-filter`, borde/reflejo sutil, fallback `@supports`, `prefers-reduced-transparency` y respeto a `prefers-reduced-motion`.
- Las tablas densas y bloques de lectura usan superficies opacas para preservar contraste.

## Marca de empresa

- `AuthStore.company()` expone `name`, `businessType`, `logoUrl` y `whatsapp`.
- El perfil del negocio permite subir un logo PNG/JPG/WebP de máximo 200 KB; se guarda como data URL en el contrato de perfil y se refresca en el store al guardar.
- Los tickets y reportes de los productos deben leer `company().logoUrl` y `company().name`; si no hay logo, usar el fallback de Nemkit. El `whatsapp` se usa en el catálogo público.
- El backend `nemkit` persiste `companyLogoUrl` y `companyWhatsapp` y los devuelve en la sesión (`company`) y en el perfil.

## Skills de UX/UI

- **`primeng-tailwind`**: base oscura única, acento por producto (`--nk-accent`, `--nk-accent-text`), componentes standalone con `OnPush`/signals, clases semánticas propias, tablas `.inventory-table` (no `p-table` para tablas ya existentes), Tailwind solo puntual, sin `::ng-deep` ni `!important` nuevos. Aplica a toda la librería y a las apps.
- **`nemkit-ux-mobile`**: UX/UI móvil nativa y glass navigation: sidebar/dock propio con CSS y variables, contraste, foco visible, `aria-current`, objetivos de 44×44, `env(safe-area-inset-*)`, bottom sheets, fallback de transparencia y `prefers-reduced-motion`. Aplica al shell, auth, diálogos y navegación móvil.
- **`spatial-glass-dashboard`**: adaptación Angular de la estética spatial glass (ventana flotante, dock de 4 vistas, rail secundario, KPI cards). Se usa **solo** cuando el usuario lo solicita explícitamente, en dashboards y capas de navegación; no se aplica a tablas densas. Se descartan las piezas React-específicas del skill (fondo fotográfico, `lucide`, `dnd-kit`, Zustand). Las primitivas viven en `styles/components/spatial-glass.css`.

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
