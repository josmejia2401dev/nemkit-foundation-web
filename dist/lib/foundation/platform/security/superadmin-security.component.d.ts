import * as i0 from "@angular/core";
type SecurityTab = "summary" | "audit" | "countries" | "emails" | "ips" | "settings" | "exceptions" | "log";
export declare class SuperadminSecurityComponent {
    activeTab: import("@angular/core").WritableSignal<SecurityTab>;
    readonly tabs: Array<{
        id: SecurityTab;
        label: string;
        icon: string;
    }>;
    select(tab: SecurityTab): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminSecurityComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminSecurityComponent, "app-superadmin-security", never, {}, {}, never, never, true, never>;
}
export {};
