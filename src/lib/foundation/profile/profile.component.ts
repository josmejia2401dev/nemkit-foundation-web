import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, inject, OnInit, signal } from "@angular/core";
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
import { UserProfile, UserProfileResponse } from "./profile.models";

@Component({
  selector: "app-profile",
  standalone: true,
  imports: [
    CommonModule,
    BusinessProfileSectionComponent,
    LegalConsentCardComponent,
    ProfileAccountCardComponent,
    ProfileIdentityCardComponent,
    ProfilePasswordDialogComponent,
    ProfilePlanCardComponent,
    ProfilePaymentsCardComponent,
    ProfileSecurityCardComponent,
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

  /** Base del endpoint de perfil según el tipo de sesión (empresa o empleado). */
  private get base(): string {
    return this.authStore.sessionType() === "employee" ? "/foundation/employees/profile" : "/foundation/users/profile";
  }

  get showBusinessSettings(): boolean {
    const profile = this.profile();
    return Boolean(profile?.companyName && profile.roles.includes("ADMIN"));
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

  saveProfile({ fullName, email }: ProfileIdentityChanges): void {
    this.savingProfile.set(true);
    const body = this.authStore.sessionType() === "employee"
      ? { name: fullName, email }
      : { fullName, email };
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
          email: updatedProfile.email,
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

  openPasswordDialog(): void {
    this.passwordDialogVisible.set(true);
  }

  changePassword({ currentPassword, newPassword }: PasswordChange): void {
    this.savingPassword.set(true);
    this.api
      .put(`${this.base}/password`, { currentPassword, newPassword })
      .subscribe({
        next: () => {
          this.savingPassword.set(false);
          this.passwordDialogVisible.set(false);
          this.notifications.success("Contraseña actualizada");
        },
        error: () => this.savingPassword.set(false),
      });
  }

  closePasswordDialog(): void {
    this.passwordDialogVisible.set(false);
  }
}
