import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { BillingService, PaymentRecord, PaymentStatus } from "../../../../core/services/billing.service";
import { PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { formatCurrency } from "../../../../shared/utils/currency.util";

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
  imports: [CommonModule, PaginationComponent],
  templateUrl: "./profile-payments-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePaymentsCardComponent implements OnInit {
  readonly pageSize = PAGE_SIZE;
  private readonly billing = inject(BillingService);

  readonly payments = signal<PaymentRecord[]>([]);
  readonly loading = signal(true);
  readonly page = signal(1);
  readonly pageCount = signal(1);
  readonly total = signal(0);
  readonly errorMessage = signal("");

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.errorMessage.set("");
    this.billing.listMine({ page: this.page(), limit: PAGE_SIZE }).subscribe({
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

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.page.set(page);
    this.load();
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
