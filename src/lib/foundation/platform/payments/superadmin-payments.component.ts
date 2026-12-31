
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { BillingService, PaymentRecord, PaymentStatus } from "../../../core/services/billing.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../shared/components/pagination/pagination.component";
import { pagedList } from "../../../shared/utils/paged-list";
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
  imports: [FormsModule, PaginationComponent],
  templateUrl: "./superadmin-payments.component.html",
})
export class SuperadminPaymentsComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  private readonly billing = inject(BillingService);

  readonly statusLabels = STATUS_LABELS;
  readonly statuses: PaymentStatus[] = ["pending", "paid", "failed", "cancelled"];

  errorMessage = signal("");
  selected = signal<PaymentRecord | null>(null);
  statusFilter = "";
  planFilter = "";
  search = "";

  private readonly list = pagedList<PaymentRecord>(
    (page, limit) => this.billing.listAll({
      page,
      limit,
      status: this.statusFilter || undefined,
      planCode: this.planFilter || undefined,
      search: this.search.trim() || undefined,
    }),
    {
      limit: this.pageSize,
      onLoad: () => this.errorMessage.set(""),
      onError: (error: any) => this.errorMessage.set(
        error?.error?.message || "No se pudieron cargar los pagos.",
      ),
    },
  );
  readonly payments = this.list.items;
  readonly loading = this.list.loading;
  readonly page = this.list.page;
  readonly pageCount = this.list.pageCount;
  readonly total = this.list.total;

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.list.load();
  }

  applyFilters(): void {
    this.list.applyFilters();
  }

  goToPage(page: number): void {
    this.list.goToPage(page);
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
