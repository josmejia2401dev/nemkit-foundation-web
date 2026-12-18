import { DatePipe } from "@angular/common";
import { ChangeDetectionStrategy, Component, HostListener, inject } from "@angular/core";
import { Router } from "@angular/router";
import { ConfirmService } from "../../../core/services/confirm.service";
import { PushInboxService } from "../push-inbox.service";
import { PushInboxItem } from "../push.service";

/** Diálogo con el detalle de una notificación push y sus acciones por cuenta. */
@Component({
  selector: "app-push-notification-detail-dialog",
  standalone: true,
  imports: [DatePipe],
  templateUrl: "./push-notification-detail-dialog.component.html",
  styleUrl: "./push-notification-detail-dialog.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationDetailDialogComponent {
  readonly inbox = inject(PushInboxService);
  private readonly confirm = inject(ConfirmService);
  private readonly router = inject(Router);

  @HostListener("document:keydown.escape")
  onEscape(): void {
    if (this.inbox.detailItem()) this.close();
  }

  close(): void {
    this.inbox.closeDetail();
  }

  hasLink(item: PushInboxItem): boolean {
    const target = item.url?.trim();
    return Boolean(target && target !== "/");
  }

  async markViewed(item: PushInboxItem): Promise<void> {
    if (item.isRead) return;
    await this.inbox.markRead(item);
  }

  async remove(item: PushInboxItem): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: "Eliminar notificación",
      message: "Se quitará de tu bandeja de notificaciones. No afecta a otras cuentas.",
      confirmLabel: "Eliminar",
      cancelLabel: "Cancelar",
      severity: "danger",
    });
    if (!confirmed) return;
    await this.inbox.deleteItem(item);
  }

  openLink(item: PushInboxItem): void {
    const target = item.url?.trim() || "/";
    void this.inbox.markRead(item);
    this.close();
    if (target.startsWith("/") && !target.startsWith("//")) {
      void this.router.navigateByUrl(target);
      return;
    }
    if (/^https:\/\//i.test(target)) {
      window.open(target, "_blank", "noopener,noreferrer");
    }
  }
}
