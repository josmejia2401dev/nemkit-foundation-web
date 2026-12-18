import { Injectable, computed, inject, signal } from "@angular/core";
import { firstValueFrom } from "rxjs";
import { NotificationService } from "../../core/services/notification.service";
import { AuthStore } from "../../core/store/auth.store";
import { PushInboxItem, PushService } from "./push.service";

const POLL_INTERVAL_MS = 60_000;
const INBOX_PAGE_SIZE = 20;

/**
 * Bandeja de avisos push de la cuenta abierta. Mantiene el contador de no
 * leídos de la campanita alineado entre dispositivos y expone las acciones
 * para abrir el panel y marcar avisos como leídos.
 */
@Injectable({ providedIn: "root" })
export class PushInboxService {
  private readonly push = inject(PushService);
  private readonly authStore = inject(AuthStore);
  private readonly notifications = inject(NotificationService);

  private pollTimer: ReturnType<typeof setInterval> | null = null;
  private started = false;
  private generation = 0;
  private mutationVersion = 0;

  readonly items = signal<PushInboxItem[]>([]);
  readonly unread = signal(0);
  readonly loading = signal(false);
  readonly refreshing = signal(false);
  readonly loaded = signal(false);
  readonly error = signal(false);
  readonly panelOpen = signal(false);
  readonly detailItem = signal<PushInboxItem | null>(null);
  readonly busy = signal(false);

  readonly isSuperAdmin = computed(() =>
    (this.authStore.user()?.roles ?? []).includes("SUPERADMIN"),
  );

  readonly eligible = computed(() =>
    Boolean(this.authStore.user()) && this.authStore.isLoggedIn() && !this.isSuperAdmin(),
  );

  readonly hasUnread = computed(() => this.unread() > 0);
  readonly badge = computed(() => (this.unread() > 99 ? "99+" : String(this.unread())));

  async start(): Promise<void> {
    if (this.started) return;
    this.started = true;
    const current = ++this.generation;

    if (!this.eligible()) {
      this.loaded.set(true);
      return;
    }

    await this.refresh();
    if (current !== this.generation) return;
    this.startPolling();
  }

  stop(): void {
    this.generation += 1;
    this.mutationVersion = 0;
    this.started = false;
    this.stopPolling();
    this.items.set([]);
    this.unread.set(0);
    this.loading.set(false);
    this.refreshing.set(false);
    this.loaded.set(false);
    this.error.set(false);
    this.panelOpen.set(false);
    this.detailItem.set(null);
    this.busy.set(false);
  }

  onVisibilityChange(): void {
    if (document.visibilityState === "visible" && this.eligible()) void this.refresh();
  }

  onOnline(): void {
    if (this.eligible()) void this.refresh();
  }

  setPanelOpen(open: boolean): void {
    this.panelOpen.set(open);
    if (open) void this.refresh();
  }

  togglePanel(): void {
    this.setPanelOpen(!this.panelOpen());
  }

  closePanel(): void {
    this.panelOpen.set(false);
  }

  openDetail(item: PushInboxItem): void {
    this.panelOpen.set(false);
    this.detailItem.set(item);
  }

  closeDetail(): void {
    this.detailItem.set(null);
  }

  async refresh(): Promise<void> {
    if (!this.eligible() || this.refreshing()) return;
    const current = this.generation;
    const mutationAtStart = this.mutationVersion;
    this.refreshing.set(true);
    if (!this.loaded()) this.loading.set(true);
    try {
      const response = await firstValueFrom(
        this.push.listInbox({ page: 1, limit: INBOX_PAGE_SIZE }),
      );
      if (current !== this.generation || mutationAtStart !== this.mutationVersion) return;
      this.items.set(response.items);
      this.unread.set(response.unread);
      this.loaded.set(true);
      this.error.set(false);
      const detail = this.detailItem();
      if (detail) {
        const updated = response.items.find((entry) => entry.campaignId === detail.campaignId);
        this.detailItem.set(updated ?? null);
      }
    } catch {
      if (current === this.generation && mutationAtStart === this.mutationVersion) {
        this.error.set(true);
      }
    } finally {
      if (current === this.generation) {
        this.loading.set(false);
        this.refreshing.set(false);
      }
    }
  }

  async markRead(item: PushInboxItem): Promise<void> {
    if (item.isRead) return;
    const current = this.generation;
    this.mutationVersion += 1;
    const previousItems = this.items();
    const previousUnread = this.unread();
    const previousDetail = this.detailItem();
    this.items.update((list) =>
      list.map((entry) =>
        entry.campaignId === item.campaignId ? { ...entry, isRead: true } : entry,
      ),
    );
    if (this.detailItem()?.campaignId === item.campaignId) {
      this.detailItem.update((entry) => (entry ? { ...entry, isRead: true } : entry));
    }
    this.unread.update((value) => Math.max(0, value - 1));
    try {
      await firstValueFrom(this.push.markInboxRead(item.campaignId));
    } catch {
      if (current === this.generation) {
        this.items.set(previousItems);
        this.unread.set(previousUnread);
        this.detailItem.set(previousDetail);
      }
    }
  }

  async markAllRead(): Promise<void> {
    if (this.busy() || !this.hasUnread()) return;
    const current = this.generation;
    this.mutationVersion += 1;
    const previousItems = this.items();
    const previousUnread = this.unread();
    const previousDetail = this.detailItem();
    this.busy.set(true);
    this.items.update((list) => list.map((entry) => ({ ...entry, isRead: true })));
    if (this.detailItem()) {
      this.detailItem.update((entry) => (entry ? { ...entry, isRead: true } : entry));
    }
    this.unread.set(0);
    try {
      await firstValueFrom(this.push.markAllInboxRead());
    } catch {
      if (current === this.generation) {
        this.items.set(previousItems);
        this.unread.set(previousUnread);
        this.detailItem.set(previousDetail);
      }
    } finally {
      if (current === this.generation) this.busy.set(false);
    }
  }

  async deleteItem(item: PushInboxItem): Promise<void> {
    if (this.busy()) return;
    const current = this.generation;
    this.mutationVersion += 1;
    const previousItems = this.items();
    const previousUnread = this.unread();
    const previousDetail = this.detailItem();
    this.busy.set(true);
    this.items.update((list) =>
      list.filter((entry) => entry.campaignId !== item.campaignId),
    );
    if (!item.isRead) this.unread.update((value) => Math.max(0, value - 1));
    if (this.detailItem()?.campaignId === item.campaignId) this.detailItem.set(null);
    try {
      await firstValueFrom(this.push.removeInboxItem(item.campaignId));
    } catch {
      if (current === this.generation) {
        this.items.set(previousItems);
        this.unread.set(previousUnread);
        this.detailItem.set(previousDetail);
        this.notifications.error(
          "No se pudo eliminar la notificación",
          "Intenta nuevamente.",
        );
      }
    } finally {
      if (current === this.generation) this.busy.set(false);
    }
  }

  private startPolling(): void {
    this.stopPolling();
    this.pollTimer = setInterval(() => {
      if (document.visibilityState === "visible" && navigator.onLine !== false) {
        void this.refresh();
      }
    }, POLL_INTERVAL_MS);
  }

  private stopPolling(): void {
    if (this.pollTimer != null) {
      clearInterval(this.pollTimer);
      this.pollTimer = null;
    }
  }
}
