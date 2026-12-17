import { OnInit } from "@angular/core";
import { LimitsService } from "../../core/services/limits.service";
import { BusinessProfileChanges } from "./components/business-profile-section/business-profile-section.component";
import { ProfileIdentityChanges } from "./components/profile-identity-card/profile-identity-card.component";
import { PasswordChange } from "./components/profile-password-dialog/profile-password-dialog.component";
import { UserProfile } from "./profile.models";
import * as i0 from "@angular/core";
type ProfileTabId = "personal" | "business" | "plan" | "payments" | "security";
interface ProfileTab {
    id: ProfileTabId;
    label: string;
    icon: string;
}
export declare class ProfileComponent implements OnInit {
    private api;
    private notifications;
    private authStore;
    readonly limits: LimitsService;
    profile: import("@angular/core").WritableSignal<UserProfile | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    savingProfile: import("@angular/core").WritableSignal<boolean>;
    savingBusinessProfile: import("@angular/core").WritableSignal<boolean>;
    passwordDialogVisible: import("@angular/core").WritableSignal<boolean>;
    savingPassword: import("@angular/core").WritableSignal<boolean>;
    activeTab: import("@angular/core").WritableSignal<ProfileTabId>;
    readonly tabs: import("@angular/core").Signal<ProfileTab[]>;
    /** Base del endpoint de perfil según el tipo de sesión (empresa o empleado). */
    private get base();
    get showBusinessSettings(): boolean;
    /** El plan es del tenant: solo lo ve el titular, no empleados ni superadmin. */
    get showPlanSection(): boolean;
    /** Pagos del tenant: solo el ADMIN titular (la API responde 403 a otros roles). */
    get showPaymentsSection(): boolean;
    ngOnInit(): void;
    private loadPlan;
    loadProfile(): void;
    saveProfile({ fullName, email }: ProfileIdentityChanges): void;
    saveBusinessProfile(changes: BusinessProfileChanges): void;
    selectTab(tab: ProfileTabId): void;
    onTabKeydown(event: KeyboardEvent, index: number): void;
    openPasswordDialog(): void;
    changePassword({ currentPassword, newPassword }: PasswordChange): void;
    closePasswordDialog(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfileComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfileComponent, "app-profile", never, {}, {}, never, never, true, never>;
}
export {};
