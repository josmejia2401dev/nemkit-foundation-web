import { Location } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import {
  LegalDocument,
  LegalService,
  formatLegalDate,
} from "./legal.service";
import { LEGAL_CONTACT_EMAIL } from "./legal.content";

/**
 * Página pública que renderiza un documento legal empaquetado con el frontend.
 * No consulta al backend: el contenido y su versión viajan en `legal.content.ts`
 * y deben coincidir con `LEGAL_VERSION` del backend para el registro.
 */
@Component({
  selector: "app-legal-document",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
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
  readonly contactEmail = LEGAL_CONTACT_EMAIL;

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
        this.error.set("No encontramos el documento solicitado.");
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
