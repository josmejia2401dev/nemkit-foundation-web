import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  HostListener,
  OnDestroy,
  ViewChild,
  computed,
  effect,
  inject,
  input,
  output,
  signal,
} from "@angular/core";
import { FormsModule, NgForm } from "@angular/forms";
import { FOUNDATION_CONFIG } from "../../../../config/foundation.config";
import {
  PASSWORD_MIN_LENGTH,
  PasswordStrength,
  passwordStrength,
  validatePassword,
} from "../../../../core/auth/password-policy";
import { TurnstileWidgetComponent } from "../../../../shared/security/turnstile/turnstile-widget.component";

export interface PasswordChange {
  currentPassword: string;
  newPassword: string;
  turnstileToken?: string;
}

const FOCUSABLE_SELECTOR =
  'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), iframe, [tabindex]:not([tabindex="-1"])';

/** Diálogo de cambio de contraseña; valida y delega el envío al perfil. */
@Component({
  selector: "app-profile-password-dialog",
  standalone: true,
  imports: [FormsModule, TurnstileWidgetComponent],
  templateUrl: "./profile-password-dialog.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfilePasswordDialogComponent implements AfterViewInit, OnDestroy {
  private readonly config = inject(FOUNDATION_CONFIG);
  readonly security = this.config.security;
  readonly passwordMinLength = PASSWORD_MIN_LENGTH;

  @ViewChild("dialogSection") dialogSection?: ElementRef<HTMLElement>;
  @ViewChild(TurnstileWidgetComponent) turnstile?: TurnstileWidgetComponent;

  readonly saving = input(false);
  readonly error = input<string | null>(null);
  readonly submitChange = output<PasswordChange>();
  readonly close = output<void>();

  readonly localError = signal<string | null>(null);
  readonly turnstileToken = signal("");
  readonly inlineError = computed(() => this.localError() ?? this.error());

  currentPassword = "";
  newPassword = "";
  confirmPassword = "";

  private previousActiveElement: HTMLElement | null = null;
  private previousBodyOverflow = "";

  constructor() {
    effect(() => {
      if (this.error()) this.resetCaptcha();
    });
  }

  get captchaRequired(): boolean {
    return Boolean(this.security?.turnstileSiteKey);
  }

  ngAfterViewInit(): void {
    this.previousActiveElement =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    this.previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    this.dialogSection?.nativeElement
      .querySelector<HTMLInputElement>("input")
      ?.focus();
  }

  ngOnDestroy(): void {
    document.body.style.overflow = this.previousBodyOverflow;
    this.previousActiveElement?.focus?.();
  }

  @HostListener("document:keydown", ["$event"])
  onDocumentKeydown(event: KeyboardEvent): void {
    if (event.key === "Escape") {
      if (!this.saving()) {
        event.preventDefault();
        this.requestClose();
      }
      return;
    }
    if (event.key !== "Tab") return;

    const dialog = this.dialogSection?.nativeElement;
    if (!dialog) return;
    const focusables = Array.from(
      dialog.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR),
    ).filter(
      (element) =>
        !element.hasAttribute("disabled") &&
        element.tabIndex !== -1 &&
        element.getClientRects().length > 0,
    );
    if (!focusables.length) {
      event.preventDefault();
      return;
    }

    const first = focusables[0];
    const last = focusables[focusables.length - 1];
    const active = document.activeElement as HTMLElement | null;
    const inside = Boolean(active && dialog.contains(active));

    if (event.shiftKey) {
      if (!inside || active === first) {
        event.preventDefault();
        last.focus();
      }
    } else if (!inside || active === last) {
      event.preventDefault();
      first.focus();
    }
  }

  strength(): PasswordStrength {
    return passwordStrength(this.newPassword);
  }

  hasLetterAndNumber(): boolean {
    return /[A-Za-zÀ-ÿ]/.test(this.newPassword) && /\d/.test(this.newPassword);
  }

  submit(form: NgForm, _event?: Event): void {
    if (this.saving()) return;
    this.localError.set(null);
    if (form.invalid) {
      form.control.markAllAsTouched();
      return;
    }
    if (!this.currentPassword || !this.newPassword || !this.confirmPassword) {
      this.localError.set("Completa todos los campos obligatorios.");
      return;
    }
    const policyError = validatePassword(this.newPassword);
    if (policyError) {
      form.control.get("newPassword")?.setErrors({ policy: true });
      form.control.markAllAsTouched();
      this.localError.set(policyError);
      return;
    }
    if (this.newPassword !== this.confirmPassword) {
      form.control.get("confirmPassword")?.setErrors({ mismatch: true });
      form.control.markAllAsTouched();
      this.localError.set("Las contraseñas no coinciden.");
      return;
    }
    void this.submitWithCaptcha();
  }

  requestClose(): void {
    if (this.saving()) return;
    this.clear();
    this.close.emit();
  }

  clear(): void {
    this.currentPassword = "";
    this.newPassword = "";
    this.confirmPassword = "";
    this.localError.set(null);
    this.resetCaptcha();
  }

  resetCaptcha(): void {
    this.turnstile?.reset();
    this.turnstileToken.set("");
  }

  private async submitWithCaptcha(): Promise<void> {
    const turnstileToken = await this.resolveTurnstileToken();
    if (this.captchaRequired && !turnstileToken) {
      this.localError.set(
        "No pudimos completar la verificación de seguridad. Inténtalo de nuevo.",
      );
      return;
    }
    this.submitChange.emit({
      currentPassword: this.currentPassword,
      newPassword: this.newPassword,
      ...(turnstileToken ? { turnstileToken } : {}),
    });
  }

  /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
  private async resolveTurnstileToken(): Promise<string> {
    if (!this.captchaRequired) return "";
    const current = this.turnstileToken();
    if (current) return current;
    try {
      const token = (await this.turnstile?.execute()) ?? "";
      this.turnstileToken.set(token);
      return token;
    } catch {
      return "";
    }
  }
}
