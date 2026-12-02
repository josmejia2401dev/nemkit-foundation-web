import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { firstValueFrom } from "rxjs";
import { NotificationService } from "../../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import {
  BlockStatus,
  CountryAction,
  CountryCatalogItem,
  CountryRule,
  PlatformSecurityService,
} from "../security.service";
import { COUNTRY_ACTION_LABELS } from "../security.labels";
import { SecurityJsonImportDialogComponent } from "../json-import-dialog/security-json-import-dialog.component";
import {
  JsonImportPreview,
  JsonImportProgress,
  buildImportPreview,
  errorMessage,
  importDate,
  importText,
  isRecord,
  readImportPayload,
} from "../security-json-import";

interface CountryImport {
  code: string;
  action: CountryAction;
  status: BlockStatus;
  expiresAt?: string | null;
  notes: string;
}

type CountryOperation = "enable" | "disable" | "allow" | "block";

@Component({
  selector: "app-security-countries",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule, PaginationComponent, SecurityJsonImportDialogComponent],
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

  readonly importExample = `{
  "defaults": { "action": "block", "status": "active" },
  "items": [
    "KP",
    { "code": "RU", "notes": "Bloqueo temporal" }
  ]
}`;
  importOpen = signal(false);
  importSaving = signal(false);
  importError = signal("");
  importPreview = signal<JsonImportPreview | null>(null);
  importProgress = signal<JsonImportProgress | null>(null);
  private importItems = signal<CountryImport[]>([]);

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

  openImport(): void {
    this.importOpen.set(true);
    this.importSaving.set(false);
    this.importError.set("");
    this.importPreview.set(null);
    this.importProgress.set(null);
    this.importItems.set([]);
  }

  closeImport(): void {
    if (this.importSaving()) return;
    this.importOpen.set(false);
  }

  clearImportPreview(): void {
    this.importItems.set([]);
    this.importPreview.set(null);
    this.importError.set("");
    this.importProgress.set(null);
  }

  onImportParsed(payload: unknown): void {
    const result = this.prepareImport(payload);
    this.importItems.set(result.items);
    this.importPreview.set(buildImportPreview(result.values, result.errors));
  }

  async confirmImport(): Promise<void> {
    const items = this.importItems();
    if (!items.length) return;

    this.importSaving.set(true);
    this.importError.set("");
    this.importProgress.set({ done: 0, total: items.length });

    const groups = new Map<string, { codes: string[]; action: CountryAction; status: BlockStatus; expiresAt?: string | null; notes: string }>();
    for (const item of items) {
      const key = [item.action, item.status, item.expiresAt ?? "", item.notes].join("|");
      const group = groups.get(key) ?? {
        codes: [],
        action: item.action,
        status: item.status,
        expiresAt: item.expiresAt,
        notes: item.notes,
      };
      group.codes.push(item.code);
      groups.set(key, group);
    }

    let created = 0;
    let updated = 0;
    const failures: string[] = [];
    let done = 0;
    for (const group of groups.values()) {
      try {
        const response = await firstValueFrom(this.service.createCountries(group));
        created += response.data.created;
        updated += response.data.updated;
      } catch (error) {
        failures.push(`${group.codes.join(", ")}: ${errorMessage(error)}`);
      }
      done += group.codes.length;
      this.importProgress.set({ done, total: items.length });
    }

    this.importSaving.set(false);
    this.load();
    this.loadCatalog();

    if (failures.length) {
      this.importError.set(`${failures.length} grupos no se importaron. ${failures.slice(0, 3).join(" | ")}`);
      this.notifications.error("Importación parcial", `${created} nuevos · ${updated} actualizados.`);
      return;
    }

    this.importOpen.set(false);
    this.notifications.success("Importación completada", `${created} nuevos · ${updated} actualizados.`);
  }

  private prepareImport(payload: unknown): {
    items: CountryImport[];
    values: string[];
    errors: string[];
  } {
    let root: ReturnType<typeof readImportPayload>;
    try {
      root = readImportPayload(payload);
    } catch (error) {
      return { items: [], values: [], errors: [errorMessage(error)] };
    }

    const items: CountryImport[] = [];
    const values: string[] = [];
    const errors: string[] = [];

    root.items.forEach((raw, index) => {
      try {
        const data: Record<string, unknown> = isRecord(raw) ? { ...root.defaults, ...raw } : { ...root.defaults, code: raw };
        const code = importText(data["code"] ?? data["value"]).toUpperCase();
        if (!/^[A-Z]{2}$/.test(code)) throw new Error("código ISO inválido (2 letras)");
        const actionRaw = importText(data["action"]).toLowerCase();
        const action: CountryAction = actionRaw === "allow" ? "allow" : actionRaw === "block" ? "block" : "block";
        const statusRaw = importText(data["status"]).toLowerCase();
        const status: BlockStatus = statusRaw === "inactive" ? "inactive" : "active";
        const notes = importText(data["notes"]).slice(0, 300);
        items.push({
          code,
          action,
          status,
          notes,
          expiresAt: importDate(data["expiresAt"], "expiresAt"),
        });
        values.push(`${code} · ${action}`);
      } catch (error) {
        errors.push(`${index + 1}. ${errorMessage(error)}`);
      }
    });

    return { items, values, errors };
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
