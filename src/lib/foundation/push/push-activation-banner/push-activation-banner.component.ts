import { ChangeDetectionStrategy, Component, computed, inject, signal } from "@angular/core";
import { PushDeviceSessionService } from "../push-session.service";

const STORAGE_KEY = "nk:push-activation-dismissed";

/**
 * Aviso del dashboard para activar Web Push sin ir a Perfil → Seguridad.
 * El diálogo nativo del navegador solo puede abrirse tras un clic, por eso se
 * ofrece un botón visible; si el permiso está bloqueado, explica cómo habilitarlo.
 */
@Component({
  selector: "app-push-activation-banner",
  standalone: true,
  templateUrl: "./push-activation-banner.component.html",
  styleUrl: "./push-activation-banner.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushActivationBannerComponent {
  readonly state = inject(PushDeviceSessionService);
  private readonly dismissed = signal(this.readDismissed());

  readonly show = computed(
    () => this.state.visible() && !this.state.activeHere() && !this.dismissed(),
  );

  activate(): void {
    void this.state.activate();
  }

  dismiss(): void {
    this.dismissed.set(true);
    try {
      sessionStorage.setItem(STORAGE_KEY, "dismissed");
    } catch {
      // Sin almacenamiento de sesión el aviso solo se oculta en memoria.
    }
  }

  private readDismissed(): boolean {
    try {
      return sessionStorage.getItem(STORAGE_KEY) === "dismissed";
    } catch {
      return false;
    }
  }
}
