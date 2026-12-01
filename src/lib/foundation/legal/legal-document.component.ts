import { Location } from "@angular/common";
import { Component, inject, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import {
  LegalDocument,
  LegalService,
  formatLegalDate,
} from "./legal.service";

/**
 * Página pública que renderiza un documento legal desde la API. La fuente de
 * verdad está en `nemkit`, así la versión que se muestra es la que el backend
 * exige aceptar y no puede desincronizarse del registro.
 */
@Component({
  selector: "app-legal-document",
  standalone: true,
  imports: [RouterLink],
  templateUrl: "./legal-document.component.html",
})
export class LegalDocumentComponent {
  private route = inject(ActivatedRoute);
  private location = inject(Location);
  private legal = inject(LegalService);

  readonly slug = signal<string>(this.route.snapshot.data["slug"] ?? "terminos");
  readonly document = signal<LegalDocument | null>(null);
  readonly loading = signal(true);
  readonly error = signal<string | null>(null);
  readonly formatDate = formatLegalDate;

  constructor() {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.legal.document(this.slug()).subscribe({
      next: (response) => {
        this.document.set(response.data);
        this.loading.set(false);
      },
      error: () => {
        this.error.set(
          "No pudimos cargar el documento. Revisa tu conexión e inténtalo de nuevo.",
        );
        this.loading.set(false);
      },
    });
  }

  back(): void {
    this.location.back();
  }

  print(): void {
    window.print();
  }

  get counterpart(): { slug: string; label: string } {
    return this.slug() === "privacidad"
      ? { slug: "terminos", label: "Términos y Condiciones" }
      : { slug: "privacidad", label: "Política de Tratamiento de Datos" };
  }
}
