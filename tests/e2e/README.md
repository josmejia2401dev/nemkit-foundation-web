# E2E — `nemkit-foundation-web`

`@nemkit/foundation-web` es la librería Angular compartida (auth, shell, HTTP,
sesión, límites, billing, panel superadmin). No tiene aplicación desplegable
propia: su E2E se ejecuta **en las apps consumidoras**.

## Dónde se prueba

* `nemkit-gym-web` — login empresa/empleado, shell, perfil, límites, billing.
* `nemkit-notify-web` — login, portal empresa, panel superadmin de Web Push.
* `nemkit-web` — contacto con el shell público si aplica.

Cada app consumidora mantiene sus specs en su propio `tests/e2e/`; esta carpeta
reserva el estándar y el backlog de la librería.

## Alcance objetivo de la librería

* Contrato de componentes de auth/shell expuestos a consumidores.
* Accesibilidad y ergonomía móvil de shell, tablas y diálogos.
* Contract tests de exports de `@nemkit/foundation-web` (pendientes; análogo a
  `nemkit/tests/contract/`).

## Reglas

* No crear aquí un runner con app propia; los specs viven en el proyecto dueño
  de la funcionalidad.
* Al cambiar un componente compartido, ejecutar las suites E2E impactadas de
  las apps consumidoras.
* Documentar hallazgos (`H-*`) y no corregir producto desde un PR de pruebas.
