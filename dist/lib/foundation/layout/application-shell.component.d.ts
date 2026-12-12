import * as i0 from "@angular/core";
export interface AppNavItem {
    path: string;
    label: string;
    icon: string;
}
export declare class ApplicationShellComponent {
    private readonly store;
    private readonly router;
    private readonly limits;
    private readonly api;
    private readonly silent;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    readonly navItems: import("@angular/core").InputSignal<AppNavItem[]>;
    readonly mobilePaths: import("@angular/core").InputSignal<string[]>;
    readonly showAlerts: import("@angular/core").InputSignal<boolean>;
    readonly alertCount: import("@angular/core").InputSignal<number>;
    readonly dashboardPath: import("@angular/core").InputSignal<string>;
    readonly alertsPath: import("@angular/core").InputSignal<string>;
    readonly profilePath: import("@angular/core").InputSignal<string>;
    readonly reportPath: import("@angular/core").InputSignal<string>;
    readonly showBarcodeTools: import("@angular/core").InputSignal<boolean>;
    readonly workspaceLabel: import("@angular/core").InputSignal<string>;
    readonly sidebarOpen: import("@angular/core").WritableSignal<boolean>;
    private readonly currentUrl;
    readonly user: import("@angular/core").Signal<any>;
    readonly company: import("@angular/core").Signal<import("@nemkit/foundation-web").CompanyInfo | null>;
    readonly today: Date;
    readonly mobileNavItems: import("@angular/core").Signal<AppNavItem[]>;
    readonly currentPage: import("@angular/core").Signal<string>;
    readonly currentRoleLabel: import("@angular/core").Signal<string>;
    readonly effectiveReportPath: import("@angular/core").Signal<string>;
    toggleSidebar(): void;
    closeSidebar(): void;
    closeSidebarWithEscape(): void;
    logout(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ApplicationShellComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ApplicationShellComponent, "app-application-shell", never, { "navItems": { "alias": "navItems"; "required": true; "isSignal": true; }; "mobilePaths": { "alias": "mobilePaths"; "required": false; "isSignal": true; }; "showAlerts": { "alias": "showAlerts"; "required": false; "isSignal": true; }; "alertCount": { "alias": "alertCount"; "required": false; "isSignal": true; }; "dashboardPath": { "alias": "dashboardPath"; "required": false; "isSignal": true; }; "alertsPath": { "alias": "alertsPath"; "required": false; "isSignal": true; }; "profilePath": { "alias": "profilePath"; "required": false; "isSignal": true; }; "reportPath": { "alias": "reportPath"; "required": false; "isSignal": true; }; "showBarcodeTools": { "alias": "showBarcodeTools"; "required": false; "isSignal": true; }; "workspaceLabel": { "alias": "workspaceLabel"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
