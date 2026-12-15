import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BillingService, PaymentRecord, PaymentStatus } from "../../../core/services/billing.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import { formatCurrency } from "../../../shared/utils/currency.util";

const STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: "Pendiente",
  paid: "Pagado",
  failed: "Fallido",
  cancelled: "Cancelado",
};

const METHOD_LABELS: Record<string, string> = {
  nequi: "Nequi",
  transfer: "Transferencia",
  cash: "Efectivo",
  card: "Tarjeta",
  other: "Otro",
};

/** Facturación global de la plataforma: pagos registrados por el sistema externo. */
@Component({
  selector: "app-superadmin-payments",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./superadmin-payments.component.html",
})
export class SuperadminPaymentsComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  private readonly billing = inject(BillingService);

  readonly statusLabels = STATUS_LABELS;
  readonly statuses: PaymentStatus[] = ["pending", "paid", "failed", "cancelled"];

  payments = signal<PaymentRecord[]>([]);
  loading = signal(true);
  errorMessage = signal("");
  selected = signal<PaymentRecord | null>(null);
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);
  statusFilter = "";
  planFilter = "";
  search = "";

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set("");
    this.billing.listAll({
      page: this.page(),
      limit: this.pageSize,
      status: this.statusFilter || undefined,
      planCode: this.planFilter || undefined,
      search: this.search.trim() || undefined,
    }).subscribe({
      next: (response) => {
        const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
        if (this.page() > totalPages) {
          this.page.set(totalPages);
          this.load();
          return;
        }
        this.payments.set(response.data ?? []);
        this.total.set(response.pagination?.total ?? response.data?.length ?? 0);
        this.pageCount.set(totalPages);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.errorMessage.set(error?.error?.message || "No se pudieron cargar los pagos.");
      },
    });
  }

  applyFilters(): void {
    this.page.set(1);
    this.load();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.page.set(page);
    this.load();
  }

  open(payment: PaymentRecord): void {
    this.selected.set(payment);
  }

  close(): void {
    this.selected.set(null);
  }

  statusLabel(status: PaymentStatus): string {
    return STATUS_LABELS[status] ?? status;
  }

  methodLabel(method: string | undefined): string {
    return method ? METHOD_LABELS[method] ?? method : "—";
  }

  planLabel(payment: PaymentRecord): string {
    return payment.planName || payment.planCode || "—";
  }

  formatMoney(value: number | undefined, currency = "COP"): string {
    if (currency === "COP") return formatCurrency(value);
    return new Intl.NumberFormat("es-CO", { style: "currency", currency }).format(Number(value) || 0);
  }

  formatDate(value: string | null | undefined): string {
    if (!value) return "—";
    return new Date(value).toLocaleString("es-CO", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }
}
