
import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { firstValueFrom } from "rxjs";
import { NotificationService } from "../../../../core/services/notification.service";
import { DEFAULT_PAGE_SIZE, PaginationComponent } from "../../../../shared/components/pagination/pagination.component";
import {
  BlockedEmail,
  BlockedEmailKind,
  PlatformSecurityService,
} from "../security.service";
import { BLOCK_REASONS } from "../security.labels";
import { SecurityJsonImportDialogComponent } from "../json-import-dialog/security-json-import-dialog.component";
import {
  JsonImportField,
  JsonImportPreview,
  JsonImportProgress,
  buildImportPreview,
  errorMessage,
  importText,
  readImportPayload,
  runImportBatch,
} from "../security-json-import";

interface EmailBlockImport {
  value: string;
  kind: BlockedEmailKind;
  reason: string;
  notes?: string;
}

@Component({
  selector: "app-security-blocked-emails",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [FormsModule, PaginationComponent, SecurityJsonImportDialogComponent],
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
    notes: string;
  } = this.emptyForm();

  readonly importExample = `{
  "defaults": { "reason": "import" },
  "items": [
    { "value": "bot@ejemplo.com" },
    { "value": "correo-temporal.com", "kind": "domain" }
  ]
}`;
  readonly importFields: JsonImportField[] = [
    { name: "items", required: true, detail: "Lista de objetos. Cada elemento debe incluir value." },
    { name: "value", required: true, detail: "Correo o dominio a bloquear. Obligatorio en cada elemento." },
    { name: "kind", detail: "email o domain. Opcional: con @ se deduce email y sin @ se deduce domain." },
    { name: "reason", detail: "manual (por defecto), abuse, bot, fraud, disposable o import." },
    { name: "notes", detail: "Texto libre hasta 500 caracteres (opcional)." },
  ];
  importOpen = signal(false);
  importSaving = signal(false);
  importError = signal("");
  importPreview = signal<JsonImportPreview | null>(null);
  importProgress = signal<JsonImportProgress | null>(null);
  private importItems = signal<EmailBlockImport[]>([]);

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
    const failures = await runImportBatch(
      items,
      4,
      (item) => firstValueFrom(this.service.createBlockedEmail(item)),
      (done, total) => this.importProgress.set({ done, total }),
    );
    this.importSaving.set(false);
    this.applyFilters();

    if (failures.length) {
      this.importError.set(`${failures.length} no se importaron. ${failures.slice(0, 3).join(" | ")}`);
      this.notifications.error("Importación parcial", `${items.length - failures.length} bloqueos creados.`);
      return;
    }

    this.importOpen.set(false);
    this.notifications.success("Importación completada", `${items.length} bloqueos creados.`);
  }

  private prepareImport(payload: unknown): {
    items: EmailBlockImport[];
    values: string[];
    errors: string[];
  } {
    let root: ReturnType<typeof readImportPayload>;
    try {
      root = readImportPayload(payload);
    } catch (error) {
      return { items: [], values: [], errors: [errorMessage(error)] };
    }

    const items: EmailBlockImport[] = [];
    const values: string[] = [];
    const errors: string[] = [];

    root.items.forEach((item, index) => {
      try {
        const data = { ...root.defaults, ...item };
        const value = importText(data["value"]);
        if (!value) throw new Error("valor vacío");
        const kindRaw = importText(data["kind"]).toLowerCase();
        const kind: BlockedEmailKind = kindRaw === "email" || kindRaw === "domain"
          ? kindRaw
          : value.includes("@") ? "email" : "domain";
        const notes = importText(data["notes"]).slice(0, 500);
        items.push({
          value,
          kind,
          reason: importText(data["reason"]) || "manual",
          ...(notes ? { notes } : {}),
        });
        values.push(value);
      } catch (error) {
        errors.push(`${index + 1}. ${errorMessage(error)}`);
      }
    });

    return { items, values, errors };
  }

  save(form: NgForm, _event?: Event): void {
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (!this.form.value.trim()) {
      form.control.get("blockedEmailValue")?.setErrors({ required: true });
      form.control.markAllAsTouched();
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
      notes: "",
    };
  }
}
