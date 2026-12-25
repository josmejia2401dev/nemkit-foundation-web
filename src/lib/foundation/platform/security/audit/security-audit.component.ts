import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NotificationService } from "../../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import {
  AttemptStats,
  PlatformSecurityService,
  SecurityAudit,
  ReviewStatus,
} from "../security.service";
import {
  AUDIT_EVENT_LABELS,
  DECISION_LABELS,
  REASON_LABELS,
  REVIEW_LABELS,
  eventLabel,
  reasonLabel,
  signalLabel,
} from "../security.labels";
import { SecurityAuditStatsComponent } from "./security-audit-stats/security-audit-stats.component";
import { SecurityAuditDetailDialogComponent } from "./security-audit-detail-dialog/security-audit-detail-dialog.component";
import { SecurityBlockRequest, SecurityAuditBlockDialogComponent } from "./security-audit-block-dialog/security-audit-block-dialog.component";
import { SecurityAuditBulkDialogComponent } from "./security-audit-bulk-dialog/security-audit-bulk-dialog.component";
import { SecurityAuditPurgeDialogComponent } from "./security-audit-purge-dialog/security-audit-purge-dialog.component";

const REASON_OPTIONS = Object.entries(REASON_LABELS).map(([value, label]) => ({ value, label }));

@Component({
  selector: "app-security-audit",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    CommonModule,
    FormsModule,
    PaginationComponent,
    SecurityAuditStatsComponent,
    SecurityAuditDetailDialogComponent,
    SecurityAuditBlockDialogComponent,
    SecurityAuditBulkDialogComponent,
    SecurityAuditPurgeDialogComponent,
  ],
  templateUrl: "./security-audit.component.html",
})
export class SecurityAuditComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly decisionLabels = DECISION_LABELS;
  readonly reviewLabels = REVIEW_LABELS;
  readonly reasonOptions = REASON_OPTIONS;
  readonly eventOptions = [
    { value: "", label: "Todos los eventos" },
    ...Object.entries(AUDIT_EVENT_LABELS).map(([value]) => ({
      value,
      label: {
        registration: "Registros",
        login: "Inicios de sesión",
        password_reset: "Recuperación de contraseña",
      }[value] ?? value,
    })),
  ];

  private service = inject(PlatformSecurityService);
  private notifications = inject(NotificationService);

  items = signal<SecurityAudit[]>([]);
  loading = signal(true);
  error = signal("");
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);
  stats = signal<AttemptStats | null>(null);

  search = "";
  eventType = "";
  decision = "";
  reasonCode = "";
  country = "";
  reviewStatus = "";
  onlySuspicious = false;
  from = "";
  to = "";

  selectedIds = signal<number[]>([]);
  readonly selectedCount = computed(() => this.selectedIds().length);

  selected = signal<SecurityAudit | null>(null);
  blockTarget = signal<SecurityAudit | null>(null);
  blockError = signal("");
  savingBlock = signal(false);
  unblockingId = signal<number | null>(null);

  bulkOpen = signal(false);
  bulkError = signal("");
  bulkSaving = signal(false);

  purgeOpen = signal(false);
  purgeMode = signal<"selected" | "all" | "older">("selected");
  purgeError = signal("");
  purgeSaving = signal(false);


  ngOnInit(): void {
    this.load();
    this.loadStats();
  }

  load(): void {
    const query = this.filters();
    this.loading.set(true);
    this.error.set("");
    this.service.listRegistrations({
      ...query,
      page: this.page(),
      limit: this.pageSize,
    }).subscribe({
      next: (response) => {
        const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
        if (this.page() > totalPages) {
          this.page.set(totalPages);
          this.load();
          return;
        }
        this.items.set(response.data ?? []);
        this.total.set(response.pagination?.total ?? 0);
        this.pageCount.set(totalPages);
        this.selectedIds.set([]);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.error.set(error?.error?.message || "No se pudo cargar la auditoría.");
      },
    });
  }

  loadStats(): void {
    this.service.registrationStats(this.filters()).subscribe({
      next: (response) => this.stats.set(response.data),
      error: () => this.stats.set(null),
    });
  }

  applyFilters(): void {
    this.page.set(1);
    this.load();
    this.loadStats();
  }

  clearFilters(): void {
    this.search = "";
    this.eventType = "";
    this.decision = "";
    this.reasonCode = "";
    this.country = "";
    this.reviewStatus = "";
    this.onlySuspicious = false;
    this.from = "";
    this.to = "";
    this.applyFilters();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.page.set(page);
    this.load();
  }

  isSelected(id: number): boolean {
    return this.selectedIds().includes(id);
  }

  toggleSelection(id: number): void {
    this.selectedIds.update((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
  }

  toggleAll(): void {
    const ids = this.items().map((item) => item.id);
    this.selectedIds.set(this.selectedIds().length === ids.length ? [] : ids);
  }

  openDetail(item: SecurityAudit): void {
    this.selected.set(item);
  }

  closeDetail(): void {
    this.selected.set(null);
  }

  openBlock(item: SecurityAudit): void {
    this.blockTarget.set(item);
    this.blockError.set("");
  }

  closeBlock(): void {
    if (this.savingBlock()) return;
    this.blockTarget.set(null);
  }

  submitBlock(request: SecurityBlockRequest): void {
    const target = this.blockTarget();
    if (!target) return;
    if (!request.value) {
      this.blockError.set("El intento no tiene el dato necesario para bloquear.");
      return;
    }

    this.savingBlock.set(true);
    this.blockError.set("");
    this.service.blockRegistration(target.id, {
      scope: request.kind === "cidr" ? "subnet" : request.kind,
      reason: request.reason,
      notes: request.notes,
    }).subscribe({
      next: () => {
        this.savingBlock.set(false);
        this.notifications.success(
          "Intento bloqueado",
          "La decisión quedó bloqueada y las sesiones del usuario fueron revocadas.",
        );
        this.blockTarget.set(null);
        this.load();
        this.loadStats();
      },
      error: (error) => {
        this.savingBlock.set(false);
        this.blockError.set(error?.error?.message || "No se pudo bloquear el intento.");
      },
    });
  }

  /** Desactiva el bloqueo del intento y restaura su decisión original. */
  unblock(item: SecurityAudit): void {
    if (this.unblockingId() !== null) return;
    this.unblockingId.set(item.id);
    this.service.unblockRegistration(item.id).subscribe({
      next: () => {
        this.unblockingId.set(null);
        this.notifications.success(
          "Intento desbloqueado",
          "El bloqueo se desactivó y la decisión original fue restaurada.",
        );
        this.load();
        this.loadStats();
      },
      error: (error) => {
        this.unblockingId.set(null);
        this.notifications.error(
          "No se pudo desbloquear",
          error?.error?.message || "Intenta de nuevo en unos segundos.",
        );
      },
    });
  }

  /** Revisa uno o varios intentos seleccionados. */
  reviewSelection(status: ReviewStatus): void {
    const ids = this.selectedIds();
    if (!ids.length) return;
    let pending = ids.length;
    let failed = 0;
    for (const id of ids) {
      this.service.reviewRegistration(id, { reviewStatus: status }).subscribe({
        next: () => {
          pending -= 1;
          if (pending === 0) this.finishReview(failed);
        },
        error: () => {
          pending -= 1;
          failed += 1;
          if (pending === 0) this.finishReview(failed);
        },
      });
    }
  }

  openPurge(mode: "selected" | "all" | "older"): void {
    if (mode === "selected" && !this.selectedIds().length) return;
    this.purgeMode.set(mode);
    this.purgeError.set("");
    this.purgeOpen.set(true);
  }

  closePurge(): void {
    if (this.purgeSaving()) return;
    this.purgeOpen.set(false);
  }

  submitPurge(olderDays?: number): void {
    this.purgeSaving.set(true);
    this.purgeError.set("");
    const body = this.purgeMode() === "all"
      ? { all: true }
      : this.purgeMode() === "older"
        ? { olderThanDays: Number(olderDays) }
        : { ids: this.selectedIds() };
    this.service.purgeRegistrations(body).subscribe({
      next: (response) => {
        this.purgeSaving.set(false);
        this.purgeOpen.set(false);
        this.selectedIds.set([]);
        this.notifications.success("Intentos eliminados", `${response.data.deleted} registros borrados.`);
        this.load();
        this.loadStats();
      },
      error: (error) => {
        this.purgeSaving.set(false);
        this.purgeError.set(error?.error?.message || "No se pudieron eliminar los intentos.");
      },
    });
  }

  openBulk(): void {
    if (!this.selectedCount()) return;
    this.bulkError.set("");
    this.bulkOpen.set(true);
  }

  closeBulk(): void {
    if (this.bulkSaving()) return;
    this.bulkOpen.set(false);
  }

  submitBulk(includeSubnet: boolean): void {
    const ids = this.selectedIds();
    if (!ids.length) return;
    this.bulkSaving.set(true);
    this.bulkError.set("");
    this.service.bulkBlockRegistrations({
      ids,
      includeSubnet,
      blockEmail: true,
      blockIp: true,
      notes: "Bloqueo desde intento de acceso",
    }).subscribe({
      next: (response) => {
        this.bulkSaving.set(false);
        this.bulkOpen.set(false);
        const { emails, domains, ips, skipped, blocked } = response.data;
        this.notifications.success(
          "Intentos bloqueados",
          `${blocked} intento${blocked === 1 ? "" : "s"} · ${emails} correos · ${domains} dominios · ${ips} IPs${skipped ? ` · ${skipped} ya existían` : ""}`,
        );
        this.load();
        this.loadStats();
      },
      error: (error) => {
        this.bulkSaving.set(false);
        this.bulkError.set(error?.error?.message || "No se pudieron bloquear los indicadores.");
      },
    });
  }

  exportCsv(): void {
    this.service.exportRegistrations(this.filters()).subscribe({
      next: (blob) => {
        const url = URL.createObjectURL(blob);
        const link = document.createElement("a");
        link.href = url;
        link.download = "intentos-acceso.csv";
        link.click();
        URL.revokeObjectURL(url);
      },
      error: () => this.notifications.error("No se pudo exportar", "Intenta de nuevo en unos segundos."),
    });
  }

  reasonLabel = reasonLabel;
  signalLabel = signalLabel;
  eventLabel = eventLabel;

  private filters(): Record<string, unknown> {
    return {
      search: this.search.trim() || undefined,
      eventType: this.eventType || undefined,
      decision: this.decision || undefined,
      reasonCode: this.reasonCode || undefined,
      country: this.country.trim() || undefined,
      reviewStatus: this.reviewStatus || undefined,
      onlySuspicious: this.onlySuspicious ? "true" : undefined,
      from: this.from ? `${this.from}T00:00:00.000Z` : undefined,
      to: this.to ? `${this.to}T23:59:59.999Z` : undefined,
    };
  }

  private finishReview(failed: number): void {
    if (failed) {
      this.notifications.error("Revisión parcial", `${failed} intentos no se pudieron actualizar.`);
    } else {
      this.notifications.success("Intentos actualizados", "El estado de revisión quedó guardado.");
    }
    this.load();
  }
}
