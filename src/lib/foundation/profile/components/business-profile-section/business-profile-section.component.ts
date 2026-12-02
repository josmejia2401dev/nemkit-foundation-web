import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  signal,
} from "@angular/core";
import { FormsModule } from "@angular/forms";

export interface BusinessProfileChanges {
  companyName: string;
  logoUrl: string;
  whatsapp: string;
}

const MAX_LOGO_BYTES = 200 * 1024;
const ALLOWED_LOGO_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

@Component({
  selector: "app-business-profile-section",
  standalone: true,
  imports: [FormsModule],
  templateUrl: "./business-profile-section.component.html",
  styleUrl: "./business-profile-section.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class BusinessProfileSectionComponent {
  readonly companyName = input("");
  readonly logoUrl = input("");
  readonly whatsapp = input("");
  readonly saving = input(false);

  readonly saveChanges = output<BusinessProfileChanges>();

  readonly name = signal("");
  readonly logo = signal("");
  readonly whatsappValue = signal("");
  readonly logoError = signal("");

  constructor() {
    effect(() => {
      this.name.set(this.companyName());
      this.logo.set(this.logoUrl());
      this.whatsappValue.set(this.whatsapp());
    });
  }

  onLogoSelected(event: Event): void {
    const input = event.target as HTMLInputElement;
    const file = input.files?.[0];
    input.value = "";
    if (!file) return;

    if (!ALLOWED_LOGO_TYPES.has(file.type)) {
      this.logoError.set("Usa un logo en PNG, JPG o WebP.");
      return;
    }
    if (file.size > MAX_LOGO_BYTES) {
      this.logoError.set("El logo no puede superar 200 KB.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      this.logo.set(String(reader.result ?? ""));
      this.logoError.set("");
    };
    reader.onerror = () => this.logoError.set("No se pudo leer el logo.");
    reader.readAsDataURL(file);
  }

  removeLogo(): void {
    this.logo.set("");
    this.logoError.set("");
  }

  submit(): void {
    this.saveChanges.emit({
      companyName: this.name().trim(),
      logoUrl: this.logo(),
      whatsapp: this.whatsappValue().trim(),
    });
  }
}
