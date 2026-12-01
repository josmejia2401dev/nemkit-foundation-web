import { CommonModule } from "@angular/common";
import { Component, OnInit, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Observable } from "rxjs";
import { NotificationService } from "../../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import {
  AttemptStats,
  PlatformSecurityService,
  SecurityAudit,
  ReviewStatus,
} from "../security.service";
import {
  BLOCK_REASONS,
  DECISION_LABELS,
  REASON_LABELS,
  REVIEW_LABELS,
  reasonLabel,
  signalLabel,
} from "../security.labels";

type BlockScope = "email" | "domain" | "ip" | "subnet";

const REASON_OPTIONS = Object.entries(REASON_LABELS).map(([value, label]) => ({ value, label }));

@Component({
  selector: "app-security-audit",
  standalone: true,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./security-audit.component.html",
})
export class SecurityAuditComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly decisionLabels = DECISION_LABELS;
  readonly reviewLabels = REVIEW_LABELS;
  readonly reasonOptions = REASON_OPTIONS;
  readonly blockReasons = BLOCK_REASONS;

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
  blockScope: BlockScope = "email";
  blockReason = "manual";
  blockNotes = "";
  blockError = signal("");
  savingBlock = signal(false);

  bulkOpen = signal(false);
  bulkError = signal("");
  bulkSaving = signal(false);
  bulkIncludeSubnet = false;

  purgeOpen = signal(false);
  purgeError = signal("");
  purgeSaving = signal(false);
  purgeBefore = "";
  purgeDecision = "rejected";
  purgeConfirm = "";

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

  openBlock(item: SecurityAudit, scope?: BlockScope): void {
    this.blockTarget.set(item);
    this.blockScope = scope ?? (item.email ? "email" : "ip");
    this.blockReason = "manual";
    this.blockNotes = "";
    this.blockError.set("");
  }

  closeBlock(): void {
    if (this.savingBlock()) return;
    this.blockTarget.set(null);
  }

  submitBlock(): void {
    const target = this.blockTarget();
    if (!target) return;

    const value = this.blockValue(target);
    if (!value) {
      this.blockError.set("El intento no tiene el dato necesario para bloquear.");
      return;
    }

    this.savingBlock.set(true);
    this.blockError.set("");
    const body = {
      value: this.blockScope === "subnet" ? target.subnet ?? "" : value,
      kind: this.blockScope === "subnet" ? "cidr" : this.blockScope,
      reason: this.blockReason,
      notes: this.blockNotes.trim() || undefined,
    };
    if (!body.value) {
      this.savingBlock.set(false);
      this.blockError.set("El intento no tiene subred calculada.");
      return;
    }
    const request: Observable<unknown> = this.blockScope === "ip" || this.blockScope === "subnet"
      ? this.service.createBlockedIp(body)
      : this.service.createBlockedEmail(body);

    request.subscribe({
      next: () => {
        this.savingBlock.set(false);
        this.notifications.success("Bloqueo creado", "El valor ya no podrá registrarse.");
        this.blockTarget.set(null);
        this.load();
      },
      error: (error) => {
        this.savingBlock.set(false);
        this.blockError.set(error?.error?.message || "No se pudo crear el bloqueo.");
      },
    });
  }

  blockValue(item: SecurityAudit): string {
    if (this.blockScope === "email") return item.email;
    if (this.blockScope === "ip") return item.ip ?? "";
    if (this.blockScope === "subnet") return item.subnet ?? "";
    return item.emailDomain || item.email.split("@")[1] || "";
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

  openBulk(): void {
    if (!this.selectedCount()) return;
    this.bulkError.set("");
    this.bulkIncludeSubnet = false;
    this.bulkOpen.set(true);
  }

  closeBulk(): void {
    if (this.bulkSaving()) return;
    this.bulkOpen.set(false);
  }

  submitBulk(): void {
    const ids = this.selectedIds();
    if (!ids.length) return;
    this.bulkSaving.set(true);
    this.bulkError.set("");
    this.service.bulkBlockRegistrations({
      ids,
      includeSubnet: this.bulkIncludeSubnet,
      blockEmail: true,
      blockIp: true,
      notes: "Bloqueo desde intentos de registro",
    }).subscribe({
      next: (response) => {
        this.bulkSaving.set(false);
        this.bulkOpen.set(false);
        const { emails, domains, ips, skipped } = response.data;
        this.notifications.success(
          "Indicadores bloqueados",
          `${emails} correos · ${domains} dominios · ${ips} IPs${skipped ? ` · ${skipped} ya existían` : ""}`,
        );
        this.load();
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
        link.download = "intentos-registro.csv";
        link.click();
        URL.revokeObjectURL(url);
      },
      error: () => this.notifications.error("No se pudo exportar", "Intenta de nuevo en unos segundos."),
    });
  }

  openPurge(): void {
    this.purgeBefore = "";
    this.purgeDecision = "rejected";
    this.purgeConfirm = "";
    this.purgeError.set("");
    this.purgeOpen.set(true);
  }

  closePurge(): void {
    if (this.purgeSaving()) return;
    this.purgeOpen.set(false);
  }

  submitPurge(): void {
    if (this.purgeConfirm.trim().toUpperCase() !== "PURGAR") {
      this.purgeError.set("Escribe PURGAR para confirmar.");
      return;
    }
    if (!this.purgeBefore) {
      this.purgeError.set("Elige la fecha de corte.");
      return;
    }
    this.purgeSaving.set(true);
    this.purgeError.set("");
    this.service.purgeRegistrations({
      before: new Date(`${this.purgeBefore}T00:00:00.000Z`).toISOString(),
      decision: this.purgeDecision || undefined,
    }).subscribe({
      next: (response) => {
        this.purgeSaving.set(false);
        this.purgeOpen.set(false);
        this.notifications.success("Intentos purgados", `${response.data.deleted} registros eliminados.`);
        this.load();
        this.loadStats();
      },
      error: (error) => {
        this.purgeSaving.set(false);
        this.purgeError.set(error?.error?.message || "No se pudo purgar. Revisa la fecha de corte.");
      },
    });
  }

  reasonLabel = reasonLabel;
  signalLabel = signalLabel;

  captchaLabel(item: SecurityAudit): string {
    if (item.captchaSuccess) return "Verificado";
    if (item.captchaRequired) return item.captchaError || "Falló";
    return "No exigido";
  }

  private filters(): Record<string, unknown> {
    return {
      search: this.search.trim() || undefined,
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
