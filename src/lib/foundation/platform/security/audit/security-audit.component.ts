import { CommonModule } from "@angular/common";
import { Component, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Observable } from "rxjs";
import { NotificationService } from "../../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import {
  PlatformSecurityService,
  SecurityAudit,
} from "../security.service";
import {
  BLOCK_REASONS,
  DECISION_LABELS,
  REASON_LABELS,
  reasonLabel,
} from "../security.labels";

type BlockScope = "email" | "domain" | "ip";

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

  search = "";
  decision = "";
  reasonCode = "";
  country = "";
  from = "";
  to = "";

  selected = signal<SecurityAudit | null>(null);
  blockTarget = signal<SecurityAudit | null>(null);
  blockScope: BlockScope = "email";
  blockReason = "manual";
  blockNotes = "";
  blockError = signal("");
  savingBlock = signal(false);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.listRegistrations({
      page: this.page(),
      limit: this.pageSize,
      search: this.search.trim() || undefined,
      decision: this.decision || undefined,
      reasonCode: this.reasonCode || undefined,
      country: this.country.trim() || undefined,
      from: this.from ? `${this.from}T00:00:00.000Z` : undefined,
      to: this.to ? `${this.to}T23:59:59.999Z` : undefined,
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
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.error.set(error?.error?.message || "No se pudo cargar la auditoría.");
      },
    });
  }

  applyFilters(): void {
    this.page.set(1);
    this.load();
  }

  clearFilters(): void {
    this.search = "";
    this.decision = "";
    this.reasonCode = "";
    this.country = "";
    this.from = "";
    this.to = "";
    this.applyFilters();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.page.set(page);
    this.load();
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
      value,
      kind: this.blockScope,
      reason: this.blockReason,
      notes: this.blockNotes.trim() || undefined,
    };
    const request: Observable<unknown> = this.blockScope === "ip"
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
    return item.emailDomain || item.email.split("@")[1] || "";
  }

  reasonLabel = reasonLabel;

  captchaLabel(item: SecurityAudit): string {
    if (item.captchaSuccess) return "Verificado";
    if (item.captchaRequired) return item.captchaError || "Falló";
    return "No exigido";
  }
}
