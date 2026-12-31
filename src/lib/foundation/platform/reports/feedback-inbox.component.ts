import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { ApiService } from "../../../core/services/api.service";
import { pagedList } from "../../../shared/utils/paged-list";
import { NotificationService } from "../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../shared/components/pagination/pagination.component";

type FeedbackType = "bug" | "suggestion" | "other";
type FeedbackStatus = "open" | "reviewed" | "resolved";

interface FeedbackItem {
  id: number;
  _id?: number;
  type: FeedbackType;
  title: string;
  description: string;
  status: FeedbackStatus;
  userSnapshot?: { fullName?: string; email?: string; companyName?: string };
  createdAt: string;
}

const TYPE_LABELS: Record<FeedbackType, string> = {
  bug: "Error",
  suggestion: "Sugerencia",
  other: "Otro",
};

const STATUS_LABELS: Record<FeedbackStatus, string> = {
  open: "Abierto",
  reviewed: "Revisado",
  resolved: "Resuelto",
};

/** Bandeja global de reportes de usuarios. Solo el super admin accede aquí. */
@Component({
  selector: "app-feedback-inbox",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./feedback-inbox.component.html",
})
export class FeedbackInboxComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  private api = inject(ApiService);
  private notifications = inject(NotificationService);

  readonly typeLabels = TYPE_LABELS;
  readonly statusLabels = STATUS_LABELS;
  readonly statuses: FeedbackStatus[] = ["open", "reviewed", "resolved"];

  errorMessage = signal("");
  statusFilter = "";
  typeFilter = "";
  search = "";
  selected = signal<FeedbackItem | null>(null);

  private readonly list = pagedList<FeedbackItem>(
    (page, limit) => this.api.list<FeedbackItem>("/foundation/feedback", {
      page,
      limit,
      status: this.statusFilter || undefined,
      type: this.typeFilter || undefined,
      search: this.search.trim() || undefined,
    }),
    {
      limit: this.pageSize,
      onLoad: () => this.errorMessage.set(""),
      onError: (error: any) => this.errorMessage.set(
        error?.error?.message || "No se pudieron cargar los reportes.",
      ),
    },
  );
  readonly items = this.list.items;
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

  open(item: FeedbackItem): void {
    this.selected.set(item);
  }

  close(): void {
    this.selected.set(null);
  }

  changeStatus(item: FeedbackItem, status: FeedbackStatus): void {
    if (item.status === status) return;
    this.api.put<FeedbackItem>(`/foundation/feedback/${item.id || item._id}/status`, { status }).subscribe({
      next: () => {
        this.notifications.success("Estado actualizado", `Ahora: ${STATUS_LABELS[status]}.`);
        this.items.update((list) =>
          list.map((candidate) => (candidate.id === item.id ? { ...candidate, status } : candidate)),
        );
        this.selected.update((current) => (current && current.id === item.id ? { ...current, status } : current));
      },
      error: (error) => this.notifications.error(
        "No se pudo actualizar",
        error?.error?.message || "Intenta actualizar el estado nuevamente.",
      ),
    });
  }

  typeIcon(type: FeedbackType): string {
    return type === "bug" ? "pi pi-exclamation-triangle" : type === "suggestion" ? "pi pi-lightbulb" : "pi pi-comment";
  }
}
