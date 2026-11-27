import { OnInit } from "@angular/core";
import { LimitStatus, LimitUsage, LimitsService, PlanCatalogEntry } from "../../core/services/limits.service";
import { BusinessProfileChanges } from "./components/business-profile-section/business-profile-section.component";
import * as i0 from "@angular/core";
interface UserProfile {
    id: number;
    fullName: string;
    email: string;
    roles: string[];
    security: {
        loginAttempts: number;
        lastLockedAt: string | null;
        lockedUntil: string | null;
        lastLoginAt: string | null;
    };
    createdAt: string;
    updatedAt: string;
    companyName?: string;
    businessType?: "retail" | "restaurant";
}
export declare class ProfileComponent implements OnInit {
    private api;
    private notifications;
    private authStore;
    readonly limits: LimitsService;
    readonly limitLabels: Record<string, string>;
    profile: import("@angular/core").WritableSignal<UserProfile | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    savingProfile: import("@angular/core").WritableSignal<boolean>;
    savingBusinessProfile: import("@angular/core").WritableSignal<boolean>;
    passwordDialogVisible: import("@angular/core").WritableSignal<boolean>;
    savingPassword: import("@angular/core").WritableSignal<boolean>;
    /** Base del endpoint de perfil según el tipo de sesión (empresa o empleado). */
    private get base();
    editName: string;
    editEmail: string;
    currentPassword: string;
    newPassword: string;
    confirmPassword: string;
    get showBusinessSettings(): boolean;
    /** El plan es del tenant: solo lo ve el titular, no empleados ni superadmin. */
    get showPlanSection(): boolean;
    limitKeys(usage: LimitUsage): string[];
    limitLabel(key: string): string;
    usagePercent(status: LimitStatus): number;
    catalogSummary(plan: PlanCatalogEntry): string;
    ngOnInit(): void;
    private loadPlan;
    loadProfile(): void;
    saveProfile(): void;
    saveBusinessProfile(changes: BusinessProfileChanges): void;
    openPasswordDialog(): void;
    changePassword(): void;
    closePasswordDialog(): void;
    private isValidEmail;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfileComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfileComponent, "app-profile", never, {}, {}, never, never, true, never>;
}
export {};
