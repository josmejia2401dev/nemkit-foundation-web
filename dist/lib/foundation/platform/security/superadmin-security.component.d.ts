import * as i0 from "@angular/core";
type SecurityTab = "summary" | "audit" | "countries" | "emails" | "ips" | "exceptions";
export declare class SuperadminSecurityComponent {
    readonly activeTab: import("@angular/core").WritableSignal<SecurityTab>;
    readonly tabs: Array<{
        id: SecurityTab;
        label: string;
        icon: string;
    }>;
    select(tab: SecurityTab): void;
    onTabKeydown(event: KeyboardEvent, index: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminSecurityComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminSecurityComponent, "app-superadmin-security", never, {}, {}, never, never, true, never>;
}
export {};
