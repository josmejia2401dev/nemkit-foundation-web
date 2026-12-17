import { DatePipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { RouterLink } from "@angular/router";
import { NotificationService } from "../../core/services/notification.service";
import { LegalConsent, LegalService } from "./legal.service";

/**
 * Tarjeta reutilizable para que el usuario consulte la versión aceptada y
 * revoque o autorice las comunicaciones comerciales (Ley 1581 de 2012, derecho
 * a revocar la autorización). No modifica la aceptación de los términos.
 */
@Component({
  selector: "app-legal-consent-card",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [DatePipe, FormsModule, RouterLink],
  templateUrl: "./legal-consent-card.component.html",
})
export class LegalConsentCardComponent implements OnInit {
  private legal = inject(LegalService);
  private notifications = inject(NotificationService);

  readonly consent = signal<LegalConsent | null>(null);
  readonly loading = signal(true);
  readonly saving = signal(false);
  readonly error = signal<string | null>(null);

  marketingConsent = false;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set(null);
    this.legal.consent().subscribe({
      next: (response) => {
        this.consent.set(response.data);
        this.marketingConsent = response.data.marketingConsent;
        this.loading.set(false);
      },
      error: () => {
        this.error.set("No pudimos cargar tus autorizaciones.");
        this.loading.set(false);
      },
    });
  }

  save(): void {
    this.saving.set(true);
    this.legal.updateMarketingConsent(this.marketingConsent).subscribe({
      next: (response) => {
        this.consent.set(response.data);
        this.marketingConsent = response.data.marketingConsent;
        this.saving.set(false);
        this.notifications.success(
          "Autorización actualizada",
          response.data.marketingConsent
            ? "Recibirás novedades y promociones de NemKit."
            : "No recibirás comunicaciones comerciales.",
        );
      },
      error: () => {
        this.saving.set(false);
        this.notifications.error(
          "No pudimos actualizar la autorización",
          "Inténtalo de nuevo en unos segundos.",
        );
      },
    });
  }

  get dirty(): boolean {
    const current = this.consent();
    return current ? current.marketingConsent !== this.marketingConsent : false;
  }
}
