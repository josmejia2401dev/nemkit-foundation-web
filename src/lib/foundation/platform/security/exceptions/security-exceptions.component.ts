
import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { Observable } from "rxjs";
import { NotificationService } from "../../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import { pagedList } from "../../../../shared/utils/paged-list";
import {
  ExceptionKind,
  PlatformSecurityService,
  SecurityException,
} from "../security.service";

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
  imports: [FormsModule, PaginationComponent],
  templateUrl: "./security-exceptions.component.html",
})
export class SecurityExceptionsComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly kindLabels = KIND_LABELS;
  readonly kinds = Object.keys(KIND_LABELS) as ExceptionKind[];

  private service = inject(PlatformSecurityService);
  private notifications = inject(NotificationService);

  error = signal("");
  search = "";
  kind = "";
  status = "";

  private readonly list = pagedList<SecurityException>(
    (page, limit) => this.service.listExceptions({
      page,
      limit,
      search: this.search.trim() || undefined,
      kind: this.kind || undefined,
      status: this.status || undefined,
    }),
    {
      limit: this.pageSize,
      onLoad: () => this.error.set(""),
      onError: (error: any) => this.error.set(
        error?.error?.message || "No se pudieron cargar las excepciones.",
      ),
    },
  );
  readonly items = this.list.items;
  readonly loading = this.list.loading;
  readonly page = this.list.page;
  readonly pageCount = this.list.pageCount;
  readonly total = this.list.total;

  dialogOpen = signal(false);
  editing = signal<SecurityException | null>(null);
  saving = signal(false);
  dialogError = signal("");
  form: {
    kind: ExceptionKind;
    value: string;
    status: "active" | "inactive";
    notes: string;
  } = this.emptyForm();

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
      notes: item.notes ?? "",
    };
    this.dialogError.set("");
    this.dialogOpen.set(true);
  }

  closeDialog(): void {
    if (this.saving()) return;
    this.dialogOpen.set(false);
  }

  save(form: NgForm, _event?: Event): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (!this.form.value.trim()) {
      form.control.get("exceptionValue")?.setErrors({ required: true });
      form.control.markAllAsTouched();
      this.dialogError.set("El valor es obligatorio.");
      return;
    }
    const current = this.editing();

    this.saving.set(true);
    this.dialogError.set("");

    const request: Observable<unknown> = current
      ? this.service.updateException(current.id, {
        kind: this.form.kind,
        value: this.form.value.trim(),
        status: this.form.status,
        notes: this.form.notes.trim(),
      })
      : this.service.createException({
        kind: this.form.kind,
        value: this.form.value.trim(),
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
      notes: "",
    };
  }
}
