import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { Observable } from "rxjs";
import { NotificationService } from "@foundation/core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "@foundation/shared/components/pagination/pagination.component";
import {
  ExceptionKind,
  PlatformSecurityService,
  SecurityException,
} from "@foundation/foundation/platform/security/security.service";

const KIND_LABELS: Record<ExceptionKind, string> = {
  email: "Correo exacto",
  domain: "Dominio",
  ip: "IP exacta",
  cidr: "Rango CIDR",
};

@Component({
  selector: "app-security-exceptions",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./security-exceptions.component.html",
})
export class SecurityExceptionsComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly kindLabels = KIND_LABELS;
  readonly kinds = Object.keys(KIND_LABELS) as ExceptionKind[];

  private service = inject(PlatformSecurityService);
  private notifications = inject(NotificationService);

  items = signal<SecurityException[]>([]);
  loading = signal(true);
  error = signal("");
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);
  search = "";
  kind = "";
  status = "";

  dialogOpen = signal(false);
  editing = signal<SecurityException | null>(null);
  saving = signal(false);
  dialogError = signal("");
  form: {
    kind: ExceptionKind;
    value: string;
    status: "active" | "inactive";
    expiresAt: string;
    notes: string;
  } = this.emptyForm();

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.listExceptions({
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
        this.error.set(error?.error?.message || "No se pudieron cargar las excepciones.");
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
    this.editing.set(null);
    this.form = this.emptyForm();
    this.dialogError.set("");
    this.dialogOpen.set(true);
  }

  openEdit(item: SecurityException): void {
    this.editing.set(item);
    this.form = {
      kind: item.kind,
      value: item.value,
      status: item.status,
      expiresAt: item.expiresAt ? item.expiresAt.slice(0, 10) : "",
      notes: item.notes ?? "",
    };
    this.dialogError.set("");
    this.dialogOpen.set(true);
  }

  closeDialog(): void {
    if (this.saving()) return;
    this.dialogOpen.set(false);
  }

  save(): void {
    if (!this.form.value.trim()) {
      this.dialogError.set("El valor es obligatorio.");
      return;
    }
    const current = this.editing();
    const expiresAt = this.form.expiresAt
      ? new Date(`${this.form.expiresAt}T23:59:59`).toISOString()
      : null;

    this.saving.set(true);
    this.dialogError.set("");

    const request: Observable<unknown> = current
      ? this.service.updateException(current.id, {
        kind: this.form.kind,
        value: this.form.value.trim(),
        status: this.form.status,
        expiresAt,
        clearExpiration: !expiresAt,
        notes: this.form.notes.trim(),
      })
      : this.service.createException({
        kind: this.form.kind,
        value: this.form.value.trim(),
        expiresAt,
        notes: this.form.notes.trim(),
      });

    request.subscribe({
      next: () => {
        this.saving.set(false);
        this.dialogOpen.set(false);
        this.notifications.success(
          current ? "Excepción actualizada" : "Excepción creada",
          "El valor podrá registrarse aunque una regla lo bloquee.",
        );
        this.load();
      },
      error: (error) => {
        this.saving.set(false);
        this.dialogError.set(error?.error?.message || "No se pudo guardar la excepción.");
      },
    });
  }

  toggleStatus(item: SecurityException): void {
    const status = item.status === "active" ? "inactive" : "active";
    this.service.updateException(item.id, { status }).subscribe({
      next: () => {
        this.notifications.success("Estado actualizado", status === "active" ? "La excepción vuelve a aplicar." : "La excepción quedó apagada.");
        this.load();
      },
      error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
    });
  }

  remove(item: SecurityException): void {
    this.service.deleteException(item.id).subscribe({
      next: () => {
        this.notifications.success("Excepción eliminada", item.value);
        this.load();
      },
      error: (error) => this.notifications.error("No se pudo eliminar", error?.error?.message || "Intenta nuevamente."),
    });
  }

  placeholder(): string {
    if (this.form.kind === "email") return "usuario@dominio.com";
    if (this.form.kind === "domain") return "dominio.com";
    if (this.form.kind === "ip") return "190.85.1.2";
    return "190.85.0.0/24";
  }

  private emptyForm() {
    return {
      kind: "email" as ExceptionKind,
      value: "",
      status: "active" as "active" | "inactive",
      expiresAt: "",
      notes: "",
    };
  }
}
