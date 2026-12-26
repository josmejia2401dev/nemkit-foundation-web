import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  OnInit,
  computed,
  inject,
  signal,
} from "@angular/core";
import { DatePipe } from "@angular/common";
import { FormsModule, NgForm } from "@angular/forms";
import { firstValueFrom } from "rxjs";
import {
  DEFAULT_PAGE_SIZE,
  PaginationComponent,
} from "../../../shared/components/pagination/pagination.component";
import { ConfirmService } from "../../../core/services/confirm.service";
import { NotificationService } from "../../../core/services/notification.service";
import {
  PushCampaign,
  PushCampaignDetail,
  PushDevice,
  PushService,
  PushSummary,
} from "../../push/push.service";

interface SendDialogState {
  target: "all" | "devices";
  deviceIds: number[];
  label: string;
}

const EMPTY_SUMMARY: PushSummary = {
  total: 0,
  online: 0,
  offline: 0,
  invalid: 0,
  enabled: false,
  onlineThresholdMs: 180000,
};

@Component({
  selector: "app-superadmin-push",
  standalone: true,
  imports: [DatePipe, FormsModule, PaginationComponent],
  templateUrl: "./superadmin-push.component.html",
  styleUrl: "./superadmin-push.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SuperadminPushComponent implements OnInit {
  private readonly push = inject(PushService);
  private readonly notifications = inject(NotificationService);
  private readonly confirm = inject(ConfirmService);

  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly campaignPageSize = DEFAULT_PAGE_SIZE;

  devices = signal<PushDevice[]>([]);
  summary = signal<PushSummary>(EMPTY_SUMMARY);
  loading = signal(true);
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);

  search = "";
  statusFilter = "all";
  accountTypeFilter = "all";
  platformFilter = "all";

  selected = signal<ReadonlySet<number>>(new Set());

  campaigns = signal<PushCampaign[]>([]);
  campaignsLoading = signal(true);
  campaignsPage = signal(1);
  campaignsPageCount = signal(1);
  campaignsTotal = signal(0);

  sendDialog = signal<SendDialogState | null>(null);
  sending = signal(false);
  sendTitle = "";
  sendBody = "";
  sendUrl = "";
  sendTag = "";

  campaignDetail = signal<PushCampaignDetail | null>(null);
  campaignDetailLoading = signal(false);

  readonly selectedCount = computed(() => this.selected().size);
  readonly selectableDevices = computed(() => this.devices().filter((device) => device.canReceivePush));
  readonly allSelected = computed(() => {
    const selectable = this.selectableDevices();
    const selected = this.selected();
    return selectable.length > 0 && selectable.every((device) => selected.has(device.id));
  });
  readonly deliverableCount = computed(() => Math.max(0, this.summary().total - this.summary().invalid));
  readonly canSendAll = computed(() => this.summary().enabled && this.deliverableCount() > 0);
  readonly onlineWindowMinutes = computed(() =>
    Math.max(1, Math.round(this.summary().onlineThresholdMs / 60000)),
  );

  ngOnInit(): void {
    this.loadDevices();
    this.loadCampaigns();
  }

  @HostListener("document:keydown.escape")
  onEscape(): void {
    if (this.campaignDetail()) {
      this.campaignDetail.set(null);
      return;
    }
    if (this.sendDialog() && !this.sending()) this.closeSendDialog();
  }

  loadDevices(): void {
    this.loading.set(true);
    this.push
      .listDevices({
        page: this.page(),
        limit: this.pageSize,
        search: this.search.trim() || undefined,
        status: this.statusFilter === "all" ? undefined : this.statusFilter,
        accountType: this.accountTypeFilter === "all" ? undefined : this.accountTypeFilter,
        platform: this.platformFilter === "all" ? undefined : this.platformFilter,
      })
      .subscribe({
        next: (response) => {
          const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
          if (this.page() > totalPages) {
            this.page.set(totalPages);
            this.loadDevices();
            return;
          }
          this.devices.set(response.data ?? []);
          this.summary.set(response.summary ?? EMPTY_SUMMARY);
          this.total.set(response.pagination?.total ?? 0);
          this.pageCount.set(totalPages);
          this.pruneSelection();
          this.loading.set(false);
        },
        error: () => this.loading.set(false),
      });
  }

  applyFilters(): void {
    this.page.set(1);
    this.selected.set(new Set());
    this.loadDevices();
  }

  reload(): void {
    this.loadDevices();
    this.loadCampaigns();
  }

  goToPage(next: number): void {
    if (next < 1 || next > this.pageCount()) return;
    this.page.set(next);
    this.selected.set(new Set());
    this.loadDevices();
  }

  isSelected(id: number): boolean {
    return this.selected().has(id);
  }

  toggleSelect(id: number, checked: boolean): void {
    const next = new Set(this.selected());
    if (checked) next.add(id);
    else next.delete(id);
    this.selected.set(next);
  }

  toggleSelectAll(checked: boolean): void {
    const next = new Set(this.selected());
    for (const device of this.selectableDevices()) {
      if (checked) next.add(device.id);
      else next.delete(device.id);
    }
    this.selected.set(next);
  }

  openSendAll(): void {
    if (!this.canSendAll()) return;
    this.openSendDialog({
      target: "all",
      deviceIds: [],
      label: `${this.deliverableCount()} dispositivo(s) activo(s)`,
    });
  }

  openSendSelected(): void {
    const ids = [...this.selected()];
    if (!ids.length) return;
    this.openSendDialog({
      target: "devices",
      deviceIds: ids,
      label: `${ids.length} dispositivo(s) seleccionado(s)`,
    });
  }

  openSendToDevice(device: PushDevice): void {
    if (!device.canReceivePush) return;
    this.openSendDialog({
      target: "devices",
      deviceIds: [device.id],
      label: device.label || device.accountEmail || `Dispositivo #${device.id}`,
    });
  }

  closeSendDialog(): void {
    this.sendDialog.set(null);
  }

  async submitSend(form: NgForm, _event?: Event): Promise<void> {
    const dialog = this.sendDialog();
    if (!dialog || this.sending()) return;
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }

    const title = this.sendTitle.trim();
    const body = this.sendBody.trim();
    const url = this.sendUrl.trim();
    const tag = this.sendTag.trim();

    if (!title || title.length > 120) {
      form.control.get("title")?.setErrors({ required: true });
      form.control.markAllAsTouched();
      this.notifications.warn("Título inválido", "Escribe un título de entre 1 y 120 caracteres.");
      return;
    }
    if (!body || body.length > 500) {
      form.control.get("body")?.setErrors({ required: true });
      form.control.markAllAsTouched();
      this.notifications.warn("Mensaje inválido", "Escribe un mensaje de entre 1 y 500 caracteres.");
      return;
    }
    if (url && !url.startsWith("/")) {
      let valid = false;
      try {
        const parsed = new URL(url);
        valid = parsed.protocol === "https:";
      } catch {
        valid = false;
      }
      if (!valid) {
        form.control.get("url")?.setErrors({ pattern: true });
        form.control.markAllAsTouched();
        this.notifications.warn("URL inválida", "Usa una ruta interna (/...) o una URL https válida.");
        return;
      }
    }
    if (tag && !/^[A-Za-z0-9_-]{1,64}$/.test(tag)) {
      form.control.get("tag")?.setErrors({ pattern: true });
      form.control.markAllAsTouched();
      this.notifications.warn("Etiqueta inválida", "Solo letras, números, guiones y guiones bajos (máx. 64).");
      return;
    }

    if (dialog.target === "all") {
      const confirmed = await this.confirm.ask({
        title: "Enviar a todos los dispositivos",
        message: `Se enviará la notificación a ${this.deliverableCount()} dispositivo(s) activo(s). Los que estén sin conexión la recibirán cuando vuelvan.`,
        confirmLabel: "Enviar ahora",
        cancelLabel: "Cancelar",
        severity: "info",
      });
      if (!confirmed) return;
    }

    this.sending.set(true);
    try {
      const result = await firstValueFrom(
        this.push.send({
          target: dialog.target,
          ...(dialog.target === "devices" ? { deviceIds: dialog.deviceIds } : {}),
          title,
          body,
          ...(url ? { url } : {}),
          ...(tag ? { tag } : {}),
        }),
      );
      this.sendDialog.set(null);
      this.resetSendForm();
      this.selected.set(new Set());
      const { sent, failed, invalid } = result.results;
      this.notifications.success(
        "Notificación enviada",
        `${sent} entregada(s) · ${failed} fallida(s) · ${invalid} inválida(s).`,
      );
      this.loadDevices();
      this.loadCampaigns(1);
    } catch {
      // El interceptor global muestra el error.
    } finally {
      this.sending.set(false);
    }
  }

  async removeDevice(device: PushDevice): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: "Eliminar dispositivo",
      message: `${device.label || "El dispositivo"} (${device.accountEmail || device.accountName || "cuenta"}) dejará de recibir notificaciones. Podrá volver a activarse desde el perfil.`,
      confirmLabel: "Eliminar",
      cancelLabel: "Cancelar",
      severity: "danger",
    });
    if (!confirmed) return;

    try {
      await firstValueFrom(this.push.removeDevice(device.id));
      this.removeFromSelection(device.id);
      this.notifications.success("Dispositivo eliminado");
      this.loadDevices();
    } catch {
      // El interceptor global muestra el error.
    }
  }

  async removeSelected(): Promise<void> {
    const ids = [...this.selected()];
    if (!ids.length) return;
    const confirmed = await this.confirm.ask({
      title: "Eliminar dispositivos seleccionados",
      message: `Se eliminarán ${ids.length} dispositivo(s). Dejarán de recibir notificaciones hasta que vuelvan a activarlas desde su perfil.`,
      confirmLabel: "Eliminar",
      cancelLabel: "Cancelar",
      severity: "danger",
    });
    if (!confirmed) return;

    try {
      const results = await Promise.allSettled(
        ids.map((id) => firstValueFrom(this.push.removeDevice(id))),
      );
      const failed = results.filter((result) => result.status === "rejected").length;
      const removed = results.length - failed;
      this.selected.set(new Set());
      if (failed) {
        this.notifications.warn(
          "Eliminación parcial",
          `${removed} dispositivo(s) eliminado(s) y ${failed} con error.`,
        );
      } else {
        this.notifications.success(`${removed} dispositivo(s) eliminado(s)`);
      }
      this.loadDevices();
    } catch {
      // El interceptor global muestra el error.
    }
  }

  loadCampaigns(page = this.campaignsPage()): void {
    this.campaignsLoading.set(true);
    this.push
      .listCampaigns({ page, limit: this.campaignPageSize })
      .subscribe({
        next: (response) => {
          const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
          if (page > totalPages) {
            this.campaignsPage.set(totalPages);
            this.loadCampaigns(totalPages);
            return;
          }
          this.campaignsPage.set(page);
          this.campaigns.set(response.data ?? []);
          this.campaignsTotal.set(response.pagination?.total ?? 0);
          this.campaignsPageCount.set(totalPages);
          this.campaignsLoading.set(false);
        },
        error: () => this.campaignsLoading.set(false),
      });
  }

  goToCampaignPage(next: number): void {
    if (next < 1 || next > this.campaignsPageCount()) return;
    this.loadCampaigns(next);
  }

  openCampaignDetail(campaign: PushCampaign): void {
    this.campaignDetailLoading.set(true);
    this.campaignDetail.set(null);
    this.push.getCampaign(campaign.id).subscribe({
      next: (detail) => {
        this.campaignDetail.set(detail);
        this.campaignDetailLoading.set(false);
      },
      error: () => this.campaignDetailLoading.set(false),
    });
  }

  closeCampaignDetail(): void {
    this.campaignDetail.set(null);
    this.campaignDetailLoading.set(false);
  }

  async removeCampaign(campaign: PushCampaign): Promise<void> {
    const confirmed = await this.confirm.ask({
      title: "Eliminar notificación",
      message: `"${campaign.title}" se quitará del historial y de la bandeja de los usuarios. No se puede deshacer.`,
      confirmLabel: "Eliminar",
      cancelLabel: "Cancelar",
      severity: "danger",
    });
    if (!confirmed) return;

    try {
      await firstValueFrom(this.push.removeCampaign(campaign.id));
      if (this.campaignDetail()?.id === campaign.id) this.closeCampaignDetail();
      this.notifications.success("Notificación eliminada");
      this.loadCampaigns();
    } catch {
      // El interceptor global muestra el error.
    }
  }

  accountTypeLabel(accountType: string): string {
    return accountType === "employee" ? "Empleado" : "Titular / admin";
  }

  platformLabel(platform: string): string {
    switch (platform) {
      case "android":
        return "Android";
      case "ios":
        return "iOS";
      case "desktop":
        return "Escritorio";
      default:
        return "Otro";
    }
  }

  platformIcon(platform: string): string {
    if (platform === "android" || platform === "ios") return "pi pi-mobile";
    if (platform === "desktop") return "pi pi-desktop";
    return "pi pi-tablet";
  }

  statusLabel(status: string): string {
    if (status === "online") return "En línea";
    if (status === "offline") return "Sin conexión";
    return "Inválido";
  }

  deliveryStatusLabel(status: string): string {
    if (status === "sent") return "Entregado";
    if (status === "failed") return "Fallido";
    return "Inválido";
  }

  private openSendDialog(state: SendDialogState): void {
    this.resetSendForm();
    this.sendDialog.set(state);
  }

  private resetSendForm(): void {
    this.sendTitle = "";
    this.sendBody = "";
    this.sendUrl = "";
    this.sendTag = "";
  }

  private removeFromSelection(id: number): void {
    if (!this.selected().has(id)) return;
    const next = new Set(this.selected());
    next.delete(id);
    this.selected.set(next);
  }

  private pruneSelection(): void {
    if (!this.selected().size) return;
    const validIds = new Set(this.devices().filter((d) => d.canReceivePush).map((d) => d.id));
    const next = new Set([...this.selected()].filter((id) => validIds.has(id)));
    if (next.size !== this.selected().size) this.selected.set(next);
  }
}
