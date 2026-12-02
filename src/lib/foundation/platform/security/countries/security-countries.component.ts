import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NotificationService } from "@foundation/core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "@foundation/shared/components/pagination/pagination.component";
import {
  CountryAction,
  CountryCatalogItem,
  CountryRule,
  PlatformSecurityService,
} from "@foundation/foundation/platform/security/security.service";
import { COUNTRY_ACTION_LABELS } from "@foundation/foundation/platform/security/security.labels";

type CountryOperation = "enable" | "disable" | "allow" | "block";

@Component({
  selector: "app-security-countries",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent],
  templateUrl: "./security-countries.component.html",
})
export class SecurityCountriesComponent implements OnInit {
  readonly pageSize = DEFAULT_PAGE_SIZE;
  readonly actionLabels = COUNTRY_ACTION_LABELS;

  private service = inject(PlatformSecurityService);
  private notifications = inject(NotificationService);

  items = signal<CountryRule[]>([]);
  loading = signal(true);
  error = signal("");
  page = signal(1);
  pageCount = signal(1);
  total = signal(0);
  search = "";
  action = "";
  status = "";

  catalog = signal<CountryCatalogItem[]>([]);
  selectedIds = signal<number[]>([]);
  readonly selectedCount = computed(() => this.selectedIds().length);
  readonly dialogTitle = computed(() => {
    const rule = this.editing();
    return rule ? `${rule.code} · ${rule.name || "País"}` : "Agregar país";
  });

  dialogOpen = signal(false);
  editing = signal<CountryRule | null>(null);
  saving = signal(false);
  dialogError = signal("");
  form: {
    mode: "single" | "bulk";
    code: string;
    codes: string;
    action: CountryAction;
    status: "active" | "inactive";
    expiresAt: string;
    notes: string;
  } = this.emptyForm();

  ngOnInit(): void {
    this.load();
    this.loadCatalog();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.listCountries({
      page: this.page(),
      limit: this.pageSize,
      search: this.search.trim() || undefined,
      action: this.action || undefined,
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
        this.selectedIds.set([]);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.error.set(error?.error?.message || "No se pudieron cargar los países.");
      },
    });
  }

  loadCatalog(): void {
    this.service.countryCatalog().subscribe({
      next: (response) => this.catalog.set(response.data ?? []),
      error: () => this.catalog.set([]),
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

  isSelected(id: number): boolean {
    return this.selectedIds().includes(id);
  }

  toggleSelection(id: number): void {
    this.selectedIds.update((ids) => (ids.includes(id) ? ids.filter((item) => item !== id) : [...ids, id]));
  }

  toggleAll(): void {
    const ids = this.items().map((item) => item.id);
    this.selectedIds.set(this.selectedIds().length === ids.length ? [] : ids);
  }

  openCreate(): void {
    this.editing.set(null);
    this.form = this.emptyForm();
    this.dialogError.set("");
    this.dialogOpen.set(true);
  }

  openEdit(item: CountryRule): void {
    this.editing.set(item);
    this.form = {
      mode: "single",
      code: item.code,
      codes: "",
      action: item.action,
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
    const current = this.editing();
    const expiresAt = this.form.expiresAt
      ? new Date(`${this.form.expiresAt}T23:59:59`).toISOString()
      : current
        ? null
        : undefined;

    this.saving.set(true);
    this.dialogError.set("");

    if (current) {
      this.service.updateCountry(current.id, {
        action: this.form.action,
        status: this.form.status,
        expiresAt,
        clearExpiration: !expiresAt,
        notes: this.form.notes.trim(),
      }).subscribe({
        next: () => {
          this.saving.set(false);
          this.dialogOpen.set(false);
          this.notifications.success("País actualizado", `${current.code} · ${this.actionLabels[this.form.action]}`);
          this.load();
          this.loadCatalog();
        },
        error: (error) => {
          this.saving.set(false);
          this.dialogError.set(error?.error?.message || "No se pudo actualizar el país.");
        },
      });
      return;
    }

    const codes = this.form.mode === "bulk"
      ? this.form.codes.split(/[\s,;]+/).map((code) => code.trim()).filter(Boolean)
      : [this.form.code.trim()].filter(Boolean);
    if (!codes.length) {
      this.saving.set(false);
      this.dialogError.set("Escribe al menos un código de país (ISO de 2 letras).");
      return;
    }

    this.service.createCountries({
      codes,
      action: this.form.action,
      status: this.form.status,
      expiresAt,
      notes: this.form.notes.trim(),
    }).subscribe({
      next: (response) => {
        this.saving.set(false);
        this.dialogOpen.set(false);
        const result = response.data;
        this.notifications.success(
          "Reglas guardadas",
          `${result.created} nuevos · ${result.updated} actualizados`,
        );
        this.load();
        this.loadCatalog();
      },
      error: (error) => {
        this.saving.set(false);
        this.dialogError.set(error?.error?.message || "No se pudieron guardar los países.");
      },
    });
  }

  runBulk(operation: CountryOperation): void {
    const ids = this.selectedIds();
    if (!ids.length) return;
    this.service.bulkCountries(ids, operation).subscribe({
      next: (response) => {
        this.notifications.success("Países actualizados", `${response.data.modifiedCount} reglas modificadas.`);
        this.load();
      },
      error: (error) => this.notifications.error("No se pudo aplicar el cambio", error?.error?.message || "Intenta nuevamente."),
    });
  }

  toggleStatus(item: CountryRule): void {
    const status = item.status === "active" ? "inactive" : "active";
    this.service.updateCountry(item.id, { status }).subscribe({
      next: () => {
        this.notifications.success("Estado actualizado", status === "active" ? "La regla vuelve a aplicar." : "La regla quedó apagada.");
        this.load();
        this.loadCatalog();
      },
      error: (error) => this.notifications.error("No se pudo actualizar", error?.error?.message || "Intenta nuevamente."),
    });
  }

  remove(item: CountryRule): void {
    this.service.deleteCountry(item.id).subscribe({
      next: () => {
        this.notifications.success("Regla eliminada", item.code);
        this.load();
        this.loadCatalog();
      },
      error: (error) => this.notifications.error("No se pudo eliminar", error?.error?.message || "Intenta nuevamente."),
    });
  }

  private emptyForm() {
    return {
      mode: "single" as "single" | "bulk",
      code: "",
      codes: "",
      action: "allow" as CountryAction,
      status: "active" as "active" | "inactive",
      expiresAt: "",
      notes: "",
    };
  }
}
