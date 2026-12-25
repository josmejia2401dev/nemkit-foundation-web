import {
  ChangeDetectionStrategy,
  Component,
  effect,
  input,
  output,
  signal,
} from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";

export interface BusinessProfileChanges {
  companyName: string;
  logoUrl: string;
  whatsapp: string;
  phone: string;
  documentType: string;
  documentNumber: string;
  nitVerificationDigit: string;
  fiscalAddress: string;
  fiscalCity: string;
  fiscalDepartment: string;
  taxRegime: string;
  invoiceResolutionNumber: string;
  invoiceResolutionDate: string;
  invoicePrefix: string;
  invoiceRangeFrom: string;
  invoiceRangeTo: string;
  invoiceResolutionValidFrom: string;
  invoiceResolutionValidUntil: string;
}

interface BusinessProfileForm extends Omit<BusinessProfileChanges, "logoUrl"> {
  logoUrl: string;
}

const MAX_LOGO_BYTES = 200 * 1024;
const ALLOWED_LOGO_TYPES = new Set(["image/png", "image/jpeg", "image/webp"]);

function emptyForm(): BusinessProfileForm {
  return {
    companyName: "",
    logoUrl: "",
    whatsapp: "",
    phone: "",
    documentType: "CC",
    documentNumber: "",
    nitVerificationDigit: "",
    fiscalAddress: "",
    fiscalCity: "",
    fiscalDepartment: "",
    taxRegime: "",
    invoiceResolutionNumber: "",
    invoiceResolutionDate: "",
    invoicePrefix: "",
    invoiceRangeFrom: "",
    invoiceRangeTo: "",
    invoiceResolutionValidFrom: "",
    invoiceResolutionValidUntil: "",
  };
}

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
  readonly phone = input("");
  readonly documentType = input("CC");
  readonly documentNumber = input("");
  readonly nitVerificationDigit = input("");
  readonly fiscalAddress = input("");
  readonly fiscalCity = input("");
  readonly fiscalDepartment = input("");
  readonly taxRegime = input("");
  readonly invoiceResolutionNumber = input("");
  readonly invoiceResolutionDate = input("");
  readonly invoicePrefix = input("");
  readonly invoiceRangeFrom = input("");
  readonly invoiceRangeTo = input("");
  readonly invoiceResolutionValidFrom = input("");
  readonly invoiceResolutionValidUntil = input("");
  readonly saving = input(false);

  readonly saveChanges = output<BusinessProfileChanges>();

  readonly name = signal("");
  readonly logo = signal("");
  readonly whatsappValue = signal("");
  readonly form = signal<BusinessProfileForm>(emptyForm());
  readonly logoError = signal("");

  constructor() {
    effect(() => {
      this.name.set(this.companyName());
      this.logo.set(this.logoUrl());
      this.whatsappValue.set(this.whatsapp());
      this.form.set({
        companyName: this.companyName(),
        logoUrl: this.logoUrl(),
        whatsapp: this.whatsapp(),
        phone: this.phone(),
        documentType: this.documentType() || "CC",
        documentNumber: this.documentNumber(),
        nitVerificationDigit: this.nitVerificationDigit(),
        fiscalAddress: this.fiscalAddress(),
        fiscalCity: this.fiscalCity(),
        fiscalDepartment: this.fiscalDepartment(),
        taxRegime: this.taxRegime(),
        invoiceResolutionNumber: this.invoiceResolutionNumber(),
        invoiceResolutionDate: this.invoiceResolutionDate(),
        invoicePrefix: this.invoicePrefix(),
        invoiceRangeFrom: this.invoiceRangeFrom(),
        invoiceRangeTo: this.invoiceRangeTo(),
        invoiceResolutionValidFrom: this.invoiceResolutionValidFrom(),
        invoiceResolutionValidUntil: this.invoiceResolutionValidUntil(),
      });
    });
  }

  setField(field: keyof BusinessProfileForm, value: string): void {
    this.form.update((current) => ({ ...current, [field]: value }));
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

  submit(ngForm: NgForm, _event?: Event): void {
    if (ngForm.invalid) {
      ngForm.control.markAllAsTouched();
      return;
    }
    const form = this.form();
    const clean = (value: string) => String(value ?? "").trim();
    this.saveChanges.emit({
      companyName: clean(this.name()),
      logoUrl: this.logo(),
      whatsapp: clean(this.whatsappValue()),
      phone: clean(form.phone),
      documentType: form.documentType || "CC",
      documentNumber: clean(form.documentNumber).toUpperCase(),
      nitVerificationDigit: clean(form.nitVerificationDigit),
      fiscalAddress: clean(form.fiscalAddress),
      fiscalCity: clean(form.fiscalCity),
      fiscalDepartment: clean(form.fiscalDepartment),
      taxRegime: clean(form.taxRegime),
      invoiceResolutionNumber: clean(form.invoiceResolutionNumber),
      invoiceResolutionDate: clean(form.invoiceResolutionDate),
      invoicePrefix: clean(form.invoicePrefix).toUpperCase(),
      invoiceRangeFrom: clean(form.invoiceRangeFrom),
      invoiceRangeTo: clean(form.invoiceRangeTo),
      invoiceResolutionValidFrom: clean(form.invoiceResolutionValidFrom),
      invoiceResolutionValidUntil: clean(form.invoiceResolutionValidUntil),
    });
  }
}
