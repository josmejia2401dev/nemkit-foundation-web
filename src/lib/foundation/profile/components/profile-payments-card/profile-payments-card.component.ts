
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { BillingService, PaymentRecord, PaymentStatus } from "../../../../core/services/billing.service";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { formatCurrency } from "../../../../shared/utils/currency.util";
import { pagedList } from "../../../../shared/utils/paged-list";

const PAGE_SIZE = 5;

const STATUS_LABELS: Record<PaymentStatus, string> = {
  pending: "Pendiente",
  paid: "Pagado",
  failed: "Fallido",
  cancelled: "Cancelado",
};

/** Historial de pagos/facturas del titular de la empresa. */
@Component({
  selector: "app-profile-payments-card",
  standalone: true,
  imports: [PaginationComponent],
  templateUrl: "./profile-payments-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePaymentsCardComponent implements OnInit {
  readonly pageSize = PAGE_SIZE;
  private readonly billing = inject(BillingService);

  readonly errorMessage = signal("");

  private readonly list = pagedList<PaymentRecord>(
    (page, limit) => this.billing.listMine({ page, limit }),
    {
      limit: PAGE_SIZE,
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

  goToPage(page: number): void {
    this.list.goToPage(page);
  }

  planLabel(payment: PaymentRecord): string {
    return payment.planName || payment.planCode || "—";
  }

  statusLabel(status: PaymentStatus): string {
    return STATUS_LABELS[status] ?? status;
  }

  formatMoney(value: number | undefined, currency = "COP"): string {
    if (currency === "COP") return formatCurrency(value);
    return new Intl.NumberFormat("es-CO", { style: "currency", currency }).format(Number(value) || 0);
  }

  formatDate(value: string | null | undefined): string {
    if (!value) return "—";
    return new Date(value).toLocaleDateString("es-CO", { day: "2-digit", month: "short", year: "numeric" });
  }
}
