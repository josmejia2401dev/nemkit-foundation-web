import { OnInit } from "@angular/core";
import { SecuritySettings } from "./security.service";
import * as i0 from "@angular/core";
type SecurityTab = "summary" | "audit" | "countries" | "emails" | "ips" | "settings" | "exceptions" | "log";
export declare class SuperadminSecurityComponent implements OnInit {
    private readonly security;
    readonly activeTab: import("@angular/core").WritableSignal<SecurityTab>;
    readonly settings: import("@angular/core").WritableSignal<SecuritySettings | null>;
    readonly settingsError: import("@angular/core").WritableSignal<boolean>;
    readonly tabs: Array<{
        id: SecurityTab;
        label: string;
        icon: string;
    }>;
    ngOnInit(): void;
    loadStatus(): void;
    select(tab: SecurityTab): void;
    onTabKeydown(event: KeyboardEvent, index: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminSecurityComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminSecurityComponent, "app-superadmin-security", never, {}, {}, never, never, true, never>;
}
export {};
