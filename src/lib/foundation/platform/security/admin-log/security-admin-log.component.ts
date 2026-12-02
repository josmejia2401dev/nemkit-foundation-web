import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "@foundation/shared/components/pagination/pagination.component";
import { AdminLogEntry, PlatformSecurityService } from "@foundation/foundation/platform/security/security.service";
import { adminActionLabel } from "@foundation/foundation/platform/security/security.labels";

@Component({
  selector: "app-security-admin-log",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./security-admin-log.component.html",
})
export class SecurityAdminLogComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;

  private service = inject(PlatformSecurityService);

  items = signal<AdminLogEntry[]>([]);
  loading = signal(true);
  error = signal("");
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);
  action = "";
  entity = "";
  from = "";
  to = "";
  selected = signal<AdminLogEntry | null>(null);

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.listAdminLog({
      page: this.page(),
      limit: this.pageSize,
      action: this.action || undefined,
      entity: this.entity || undefined,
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
        this.error.set(error?.error?.message || "No se pudo cargar la bitácora.");
      },
    });
  }

  applyFilters(): void {
    this.page.set(1);
    this.load();
  }

  clearFilters(): void {
    this.action = "";
    this.entity = "";
    this.from = "";
    this.to = "";
    this.applyFilters();
  }

  goToPage(page: number): void {
    if (page < 1 || page > this.pageCount()) return;
    this.page.set(page);
    this.load();
  }

  openDetail(item: AdminLogEntry): void {
    this.selected.set(item);
  }

  closeDetail(): void {
    this.selected.set(null);
  }

  actionLabel = adminActionLabel;
}
