import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NotificationService } from "@foundation/core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "@foundation/shared/components/pagination/pagination.component";
import {
  BlockedEmail,
  BlockedEmailKind,
  PlatformSecurityService,
} from "@foundation/foundation/platform/security/security.service";
import { BLOCK_REASONS } from "@foundation/foundation/platform/security/security.labels";

@Component({
  selector: "app-security-blocked-emails",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./security-blocked-emails.component.html",
})
export class SecurityBlockedEmailsComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly blockReasons = BLOCK_REASONS;

  private service = inject(PlatformSecurityService);
  private notifications = inject(NotificationService);

  items = signal<BlockedEmail[]>([]);
  loading = signal(true);
  error = signal("");
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);
  search = "";
  kind = "";
  status = "";

  dialogOpen = signal(false);
  saving = signal(false);
  dialogError = signal("");
  form: {
    kind: BlockedEmailKind;
    value: string;
    reason: string;
    expiresAt: string;
    notes: string;
  } = this.emptyForm();

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.listBlockedEmails({
      page: this.page(),
      limit: this.pageSize,
      search: this.search.trim() || undefined,
      kind: this.kind || undefined,
      status: this.status || undefined,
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
        this.error.set(error?.error?.message || "No se pudieron cargar los correos bloqueados.");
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

  openCreate(): void {
    this.form = this.emptyForm();
    this.dialogError.set("");
    this.dialogOpen.set(true);
  }

  closeDialog(): void {
    if (this.saving()) return;
    this.dialogOpen.set(false);
  }

  save(): void {
    if (!this.form.value.trim()) {
      this.dialogError.set("El correo o dominio es obligatorio.");
      return;
    }
    this.saving.set(true);
    this.dialogError.set("");
    this.service.createBlockedEmail({
      value: this.form.value.trim(),
      kind: this.form.kind,
      reason: this.form.reason,
      notes: this.form.notes.trim() || undefined,
      expiresAt: this.form.expiresAt ? new Date(`${this.form.expiresAt}T23:59:59`).toISOString() : null,
    }).subscribe({
      next: () => {
        this.saving.set(false);
        this.dialogOpen.set(false);
        this.notifications.success("Bloqueo creado", "El correo o dominio ya no podrá registrarse.");
        this.applyFilters();
      },
      error: (error) => {
        this.saving.set(false);
        this.dialogError.set(error?.error?.message || "No se pudo crear el bloqueo.");
      },
    });
  }

  toggleStatus(item: BlockedEmail): void {
    const status = item.status === "active" ? "inactive" : "active";
    this.service.updateBlockedEmail(item.id, { status }).subscribe({
      next: () => {
        this.notifications.success("Estado actualizado", status === "active" ? "El bloqueo vuelve a estar activo." : "El bloqueo quedó inactivo.");
        this.load();
      },
      error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
    });
  }

  remove(item: BlockedEmail): void {
    this.service.deleteBlockedEmail(item.id).subscribe({
      next: () => {
        this.notifications.success("Bloqueo eliminado", item.value);
        this.load();
      },
      error: (error) => this.notifications.error("No se pudo eliminar", error?.error?.message || "Intenta nuevamente."),
    });
  }

  private emptyForm() {
    return {
      kind: "domain" as BlockedEmailKind,
      value: "",
      reason: "manual",
      expiresAt: "",
      notes: "",
    };
  }
}
