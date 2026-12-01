import { Routes } from "@angular/router";

/**
 * Páginas legales públicas y transversales. Los slugs son estables porque los
 * enlaces del registro y de los correos apuntan a ellos.
 */
export function createFoundationLegalRoutes(): Routes {
  return [
    {
      path: "legal",
      children: [
        { path: "", pathMatch: "full", redirectTo: "terminos" },
        {
          path: "terminos",
          title: "Términos y Condiciones — Nemkit",
          data: { slug: "terminos" },
          loadComponent: () =>
            import("./legal-document.component").then(
              (module) => module.LegalDocumentComponent,
            ),
        },
        {
          path: "privacidad",
          title: "Política de Tratamiento de Datos — Nemkit",
          data: { slug: "privacidad" },
          loadComponent: () =>
            import("./legal-document.component").then(
              (module) => module.LegalDocumentComponent,
            ),
        },
      ],
    },
  ];
}

export const foundationLegalRoutes: Routes = createFoundationLegalRoutes();
