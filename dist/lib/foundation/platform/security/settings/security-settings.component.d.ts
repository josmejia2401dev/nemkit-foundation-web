import { OnInit } from "@angular/core";
import { SecuritySettings } from "@foundation/foundation/platform/security/security.service";
import * as i0 from "@angular/core";
type SettingsForm = {
    registrationEnabled: boolean;
    captchaRequired: boolean;
    geoEnabled: boolean;
    geoMode: "allowlist" | "blocklist";
    geoUnknownAction: "allow" | "reject";
    rateLimitIp: number;
    rateLimitEmail: number;
    rateLimitSubnet: number;
    rateLimitWindowMinutes: number;
    auditRetentionDays: number;
};
export declare class SecuritySettingsComponent implements OnInit {
    private service;
    private notifications;
    settings: import("@angular/core").WritableSignal<SecuritySettings | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    error: import("@angular/core").WritableSignal<string>;
    saving: import("@angular/core").WritableSignal<boolean>;
    resetting: import("@angular/core").WritableSignal<boolean>;
    acknowledged: import("@angular/core").WritableSignal<boolean>;
    form: import("@angular/core").WritableSignal<SettingsForm>;
    readonly captchaConfigured: import("@angular/core").Signal<boolean>;
    readonly hasOverrides: import("@angular/core").Signal<boolean>;
    readonly countryRuleCount: import("@angular/core").Signal<number>;
    readonly updatedAt: import("@angular/core").Signal<string | null>;
    /** Cambios que pueden cortar registros legítimos y exigen confirmación. */
    readonly riskyChanges: import("@angular/core").Signal<string[]>;
    readonly canSave: import("@angular/core").Signal<boolean>;
    ngOnInit(): void;
    load(): void;
    patch<K extends keyof SettingsForm>(key: K, value: SettingsForm[K]): void;
    save(): void;
    reset(): void;
    /** Envía solo lo que cambió: los overrides guardados quedan mínimos. */
    private buildChanges;
    private toForm;
    private emptyForm;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecuritySettingsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecuritySettingsComponent, "app-security-settings", never, {}, {}, never, never, true, never>;
}
export {};
