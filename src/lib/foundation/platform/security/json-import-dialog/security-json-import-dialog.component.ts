import { ChangeDetectionStrategy, Component, input, output, signal } from "@angular/core";
import { JsonImportField, JsonImportPreview, JsonImportProgress } from "../security-json-import";

/**
 * Diálogo reutilizable para cargar un JSON y confirmar la importación.
 * La lectura del archivo es local; cada pestaña valida y ejecuta sus llamadas.
 */
@Component({
  selector: "app-security-json-import-dialog",
  standalone: true,
  templateUrl: "./security-json-import-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class SecurityJsonImportDialogComponent {
  readonly title = input.required<string>();
  readonly description = input("");
  readonly example = input("");
  readonly fields = input<JsonImportField[]>([]);
  readonly preview = input<JsonImportPreview | null>(null);
  readonly saving = input(false);
  readonly progress = input<JsonImportProgress | null>(null);
  readonly error = input("");

  readonly parsed = output<unknown>();
  readonly reset = output<void>();
  readonly confirm = output<void>();
  readonly close = output<void>();

  readonly fileName = signal("");
  readonly fileError = signal("");
  readonly copied = signal(false);

  onFile(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    this.fileError.set("");
    this.reset.emit();
    if (!file) return;
    this.fileName.set(file.name);

    if (file.size > 1024 * 1024) {
      this.fileError.set("El archivo supera 1 MB. Divide la lista en partes más pequeñas.");
      return;
    }

    file.text()
      .then((text) => {
        try {
          this.parsed.emit(JSON.parse(text));
        } catch {
          this.fileError.set("El archivo no contiene un JSON válido.");
        }
      })
      .catch(() => this.fileError.set("No se pudo leer el archivo."));
  }

  async copyExample(): Promise<void> {
    try {
      await navigator.clipboard.writeText(this.example());
      this.copied.set(true);
    } catch {
      this.fileError.set("No se pudo copiar. Selecciona el texto del ejemplo manualmente.");
    }
  }

  submit(): void {
    if (this.saving() || !this.preview()?.valid) return;
    this.confirm.emit();
  }
}
