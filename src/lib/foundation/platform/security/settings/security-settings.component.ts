import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, computed, inject, signal } from "@angular/core";
import { FormsModule } from "@angular/forms";
import { NotificationService } from "../../../../core/services/notification.service";
import { PlatformSecurityService, SecuritySettings, SettingsInput } from "../security.service";

type SettingsForm = {
  registrationEnabled: boolean;
  captchaRequired: boolean;
  rateLimitIp: number;
  rateLimitEmail: number;
  rateLimitSubnet: number;
  rateLimitWindowMinutes: number;
  auditRetentionDays: number;
};

@Component({
  selector: "app-security-settings",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, FormsModule],
  templateUrl: "./security-settings.component.html",
})
export class SecuritySettingsComponent implements OnInit {
  private service = inject(PlatformSecurityService);
  private notifications = inject(NotificationService);

  settings = signal<SecuritySettings | null>(null);
  loading = signal(true);
  error = signal("");
  saving = signal(false);
  resetting = signal(false);
  acknowledged = signal(false);
  form = signal<SettingsForm>(this.emptyForm());

  readonly captchaConfigured = computed(() => this.settings()?.effective.captchaConfigured === true);
  readonly hasOverrides = computed(() => Object.keys(this.settings()?.overrides ?? {}).length > 0);
  readonly updatedAt = computed(() => this.settings()?.updatedAt ?? null);

  /** Cambios que pueden cortar registros legítimos y exigen confirmación. */
  readonly riskyChanges = computed(() => {
    const current = this.settings();
    const form = this.form();
    if (!current) return [] as string[];
    const effective = current.effective;
    const changes: string[] = [];
    if (effective.enabled && !form.registrationEnabled) {
      changes.push("desactivar el registro de nuevas empresas");
    }
    return changes;
  });

  readonly canSave = computed(() => this.riskyChanges().length === 0 || this.acknowledged());

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.getSettings().subscribe({
      next: (response) => {
        this.settings.set(response.data);
        this.form.set(this.toForm(response.data));
        this.acknowledged.set(false);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.error.set(error?.error?.message || "No se pudo cargar la configuración.");
      },
    });
  }

  patch<K extends keyof SettingsForm>(key: K, value: SettingsForm[K]): void {
    this.form.update((current) => ({ ...current, [key]: value }));
  }

  save(): void {
    if (!this.canSave()) return;
    const body = this.buildChanges();
    if (!Object.keys(body).length) {
      this.notifications.info("Sin cambios", "La configuración ya coincide con lo guardado.");
      return;
    }
    this.saving.set(true);
    this.service.updateSettings(body).subscribe({
      next: (response) => {
        this.settings.set(response.data);
        this.form.set(this.toForm(response.data));
        this.acknowledged.set(false);
        this.saving.set(false);
        this.notifications.success("Configuración aplicada", "Los cambios rigen desde el siguiente intento de registro.");
      },
      error: (error) => {
        this.saving.set(false);
        this.notifications.error("No se pudo guardar", error?.error?.message || "Intenta nuevamente.");
      },
    });
  }

  reset(): void {
    this.resetting.set(true);
    this.service.resetSettings().subscribe({
      next: (response) => {
        this.settings.set(response.data);
        this.form.set(this.toForm(response.data));
        this.acknowledged.set(false);
        this.resetting.set(false);
        this.notifications.success("Valores restaurados", "El panel vuelve a usar los valores por defecto.");
      },
      error: (error) => {
        this.resetting.set(false);
        this.notifications.error("No se pudo restaurar", error?.error?.message || "Intenta nuevamente.");
      },
    });
  }

  /** Envía solo lo que cambió: los overrides guardados quedan mínimos. */
  private buildChanges(): SettingsInput {
    const current = this.settings();
    if (!current) return {};
    const effective = current.effective;
    const form = this.form();
    const body: SettingsInput = {};

    if (form.registrationEnabled !== effective.enabled) {
      body.registrationEnabled = form.registrationEnabled;
    }
    if (form.captchaRequired !== effective.captchaRequired) {
      body.captchaRequired = form.captchaRequired;
    }
    if (form.rateLimitIp !== effective.rateLimit.ip) {
      body.rateLimitIp = form.rateLimitIp;
    }
    if (form.rateLimitEmail !== effective.rateLimit.email) {
      body.rateLimitEmail = form.rateLimitEmail;
    }
    if (form.rateLimitSubnet !== effective.rateLimit.subnet) {
      body.rateLimitSubnet = form.rateLimitSubnet;
    }
    const windowMs = Math.round(effective.rateLimit.windowMs / 60_000);
    if (form.rateLimitWindowMinutes !== windowMs) {
      body.rateLimitWindowMs = form.rateLimitWindowMinutes * 60_000;
    }
    if (form.auditRetentionDays !== effective.auditRetentionDays) {
      body.auditRetentionDays = form.auditRetentionDays;
    }
    return body;
  }

  private toForm(settings: SecuritySettings): SettingsForm {
    const effective = settings.effective;
    return {
      registrationEnabled: effective.enabled,
      captchaRequired: effective.captchaRequired,
      rateLimitIp: effective.rateLimit.ip,
      rateLimitEmail: effective.rateLimit.email,
      rateLimitSubnet: effective.rateLimit.subnet,
      rateLimitWindowMinutes: Math.round(effective.rateLimit.windowMs / 60_000),
      auditRetentionDays: effective.auditRetentionDays,
    };
  }

  private emptyForm(): SettingsForm {
    return {
      registrationEnabled: true,
      captchaRequired: false,
      rateLimitIp: 5,
      rateLimitEmail: 3,
      rateLimitSubnet: 20,
      rateLimitWindowMinutes: 60,
      auditRetentionDays: 180,
    };
  }
}
