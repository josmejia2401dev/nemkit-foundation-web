
import { ChangeDetectionStrategy, Component, computed, inject, OnInit, signal } from "@angular/core";
import { finalize, timeout } from "rxjs";
import { ApiService } from "../../core/services/api.service";
import { NotificationService } from "../../core/services/notification.service";
import { LimitsService } from "../../core/services/limits.service";
import { AuthStore } from "../../core/store/auth.store";
import { BusinessProfileChanges, BusinessProfileSectionComponent } from "./components/business-profile-section/business-profile-section.component";
import { LegalConsentCardComponent } from "../legal/legal-consent-card.component";
import { ProfileAccountCardComponent } from "./components/profile-account-card/profile-account-card.component";
import { ProfileIdentityCardComponent, ProfileIdentityChanges } from "./components/profile-identity-card/profile-identity-card.component";
import { PasswordChange, ProfilePasswordDialogComponent } from "./components/profile-password-dialog/profile-password-dialog.component";
import { ProfilePlanCardComponent } from "./components/profile-plan-card/profile-plan-card.component";
import { ProfilePaymentsCardComponent } from "./components/profile-payments-card/profile-payments-card.component";
import { ProfileSecurityCardComponent } from "./components/profile-security-card/profile-security-card.component";
import { PushNotificationsCardComponent } from "../push/push-notifications-card/push-notifications-card.component";
import { UserProfile, UserProfileResponse } from "./profile.models";

type ProfileTabId = "personal" | "business" | "plan" | "payments" | "security";

interface ProfileTab {
  id: ProfileTabId;
  label: string;
  icon: string;
}

@Component({
  selector: "app-profile",
  standalone: true,
  imports: [
    BusinessProfileSectionComponent,
    LegalConsentCardComponent,
    ProfileAccountCardComponent,
    ProfileIdentityCardComponent,
    ProfilePasswordDialogComponent,
    ProfilePlanCardComponent,
    ProfilePaymentsCardComponent,
    ProfileSecurityCardComponent,
    PushNotificationsCardComponent
],
  templateUrl: "./profile.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileComponent implements OnInit {
  private api = inject(ApiService);
  private notifications = inject(NotificationService);
  private authStore = inject(AuthStore);
  readonly limits = inject(LimitsService);

  profile = signal<UserProfile | null>(null);
  loading = signal(true);
  savingProfile = signal(false);
  savingBusinessProfile = signal(false);
  passwordDialogVisible = signal(false);
  savingPassword = signal(false);
  passwordError = signal<string | null>(null);
  activeTab = signal<ProfileTabId>("personal");

  readonly tabs = computed<ProfileTab[]>(() => {
    const tabs: ProfileTab[] = [
      { id: "personal", label: "Datos personales", icon: "pi pi-user" },
    ];
    if (this.showBusinessSettings) {
      tabs.push({ id: "business", label: "Negocio", icon: "pi pi-building" });
    }
    if (this.showPlanSection) {
      tabs.push({ id: "plan", label: "Plan", icon: "pi pi-chart-pie" });
    }
    if (this.showPaymentsSection) {
      tabs.push({ id: "payments", label: "Pagos", icon: "pi pi-wallet" });
    }
    tabs.push({ id: "security", label: "Seguridad", icon: "pi pi-shield" });
    return tabs;
  });

  /** Base del endpoint de perfil según el tipo de sesión (empresa o empleado). */
  private get base(): string {
    return this.authStore.sessionType() === "employee" ? "/foundation/employees/profile" : "/foundation/users/profile";
  }

  get showBusinessSettings(): boolean {
    const profile = this.profile();
    return Boolean(
      profile &&
        this.authStore.sessionType() !== "employee" &&
        profile.roles.includes("ADMIN"),
    );
  }

  /** El plan es del tenant: solo lo ve el titular, no empleados ni superadmin. */
  get showPlanSection(): boolean {
    const roles: string[] = this.authStore.user()?.roles ?? [];
    return this.authStore.sessionType() !== "employee" && !roles.includes("SUPERADMIN");
  }

  /** Pagos del tenant: solo el ADMIN titular (la API responde 403 a otros roles). */
  get showPaymentsSection(): boolean {
    const roles: string[] = this.authStore.user()?.roles ?? [];
    return this.showPlanSection && roles.includes("ADMIN");
  }

  ngOnInit(): void {
    this.loadProfile();
    this.loadPlan();
  }

  private loadPlan(): void {
    if (!this.showPlanSection) return;
    this.limits.load().subscribe({ error: () => undefined });
    this.limits.loadPlans().subscribe({ error: () => undefined });
  }

  loadProfile(): void {
    this.loading.set(true);
    this.api
      .get<UserProfileResponse & { name?: string }>(this.base)
      .pipe(
        timeout(15000),
        finalize(() => this.loading.set(false)),
      )
      .subscribe({
        next: (response) => {
          if (!response.data) {
            this.profile.set(null);
            return;
          }

          const profile: UserProfile = {
            ...response.data,
            // El perfil de empleado usa 'name'; el de empresa 'fullName'.
            fullName: response.data.fullName ?? response.data.name ?? "",
            security: {
              loginAttempts: 0,
              lastLockedAt: null,
              lockedUntil: null,
              lastLoginAt: null,
              ...response.data.security,
            },
          };

          this.profile.set(profile);
        },
        error: (error) => {
          this.profile.set(null);
          this.notifications.error(
            "No se pudo cargar el perfil",
            error?.error?.message ?? error?.message ?? "Inténtalo nuevamente.",
          );
        },
      });
  }

  saveProfile({ fullName }: ProfileIdentityChanges): void {
    this.savingProfile.set(true);
    const body = this.authStore.sessionType() === "employee"
      ? { name: fullName }
      : { fullName };
    this.api.put<UserProfile & { name?: string }>(this.base, body).subscribe({
      next: (response) => {
        const current = this.profile();
        if (!current) {
          this.savingProfile.set(false);
          return;
        }
        const updatedProfile = {
          ...current,
          ...response.data,
          fullName: response.data.fullName ?? response.data.name ?? current.fullName,
        };

        this.profile.set(updatedProfile);
        this.authStore.updateUser({
          ...this.authStore.user(),
          fullName: updatedProfile.fullName,
        });
        this.savingProfile.set(false);
        this.notifications.success("Perfil actualizado");
      },
      error: () => this.savingProfile.set(false),
    });
  }

  saveBusinessProfile(changes: BusinessProfileChanges): void {
    if (changes.companyName.length < 2) {
      this.notifications.warn("Revisa el nombre", "Escribe al menos dos caracteres para el negocio.");
      return;
    }

    this.savingBusinessProfile.set(true);
    this.api.put<Partial<UserProfile>>("/foundation/users/profile", changes).subscribe({
      next: (response) => {
        const currentProfile = this.profile();
        if (currentProfile) this.profile.set({ ...currentProfile, ...response.data });

        const currentCompany = this.authStore.company();
        this.authStore.updateCompany({
          ...(currentCompany ?? { id: currentProfile?.id ?? 0, name: changes.companyName }),
          id: currentCompany?.id ?? currentProfile?.id ?? 0,
          name: changes.companyName,
          businessType: currentCompany?.businessType ?? "retail",
          logoUrl: changes.logoUrl,
          whatsapp: changes.whatsapp,
          phone: changes.phone,
          documentType: changes.documentType,
          documentNumber: changes.documentNumber,
          nitVerificationDigit: changes.nitVerificationDigit,
          fiscalAddress: changes.fiscalAddress,
          fiscalCity: changes.fiscalCity,
          fiscalDepartment: changes.fiscalDepartment,
          taxRegime: changes.taxRegime,
          invoiceResolutionNumber: changes.invoiceResolutionNumber,
          invoiceResolutionDate: changes.invoiceResolutionDate,
          invoicePrefix: changes.invoicePrefix,
          invoiceRangeFrom: changes.invoiceRangeFrom,
          invoiceRangeTo: changes.invoiceRangeTo,
          invoiceResolutionValidFrom: changes.invoiceResolutionValidFrom,
          invoiceResolutionValidUntil: changes.invoiceResolutionValidUntil,
        });

        this.savingBusinessProfile.set(false);
        this.notifications.success(
          "Negocio actualizado",
          "Los datos del negocio se guardaron correctamente.",
        );
      },
      error: () => this.savingBusinessProfile.set(false),
    });
  }

  selectTab(tab: ProfileTabId): void {
    this.activeTab.set(tab);
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const tabs = this.tabs();
    const last = tabs.length - 1;
    let next = index;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;

    this.activeTab.set(tabs[next].id);
    requestAnimationFrame(() => {
      document.getElementById(`profile-tab-${tabs[next].id}`)?.focus();
    });
  }

  openPasswordDialog(): void {
    this.passwordError.set(null);
    this.passwordDialogVisible.set(true);
  }

  changePassword({ currentPassword, newPassword, turnstileToken }: PasswordChange): void {
    this.passwordError.set(null);
    this.savingPassword.set(true);
    this.api
      .put(`${this.base}/password`, {
        currentPassword,
        newPassword,
        ...(turnstileToken ? { turnstileToken } : {}),
      })
      .subscribe({
        next: () => {
          this.savingPassword.set(false);
          this.passwordDialogVisible.set(false);
          this.passwordError.set(null);
          this.notifications.success("Contraseña actualizada");
        },
        error: (err) => {
          this.savingPassword.set(false);
          const code = err?.error?.code;
          if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
            this.passwordError.set(
              "No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.",
            );
            return;
          }
          if (code === "TOO_MANY_REQUESTS" || err?.status === 429) {
            this.passwordError.set(
              "Demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.",
            );
            return;
          }
          this.passwordError.set(
            err?.error?.message ?? "No pudimos actualizar la contraseña. Inténtalo de nuevo.",
          );
        },
      });
  }

  closePasswordDialog(): void {
    if (this.savingPassword()) return;
    this.passwordDialogVisible.set(false);
    this.passwordError.set(null);
  }
}
