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
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    navItems: AppNavItem[];
    mobilePaths: string[];
    showAlerts: boolean;
    alertCount: number;
    dashboardPath: string;
    alertsPath: string;
    profilePath: string;
    reportPath: string;
    showBarcodeTools: boolean;
    workspaceLabel: string;
    sidebarOpen: import("@angular/core").WritableSignal<boolean>;
    user: import("@angular/core").Signal<any>;
    company: import("@angular/core").Signal<import("@nemkit/foundation-web").CompanyInfo | null>;
    today: Date;
    get mobileNavItems(): AppNavItem[];
    get currentPage(): string;
    get currentRoleLabel(): string;
    get effectiveReportPath(): string;
    toggleSidebar(): void;
    closeSidebar(): void;
    closeSidebarWithEscape(): void;
    logout(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ApplicationShellComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ApplicationShellComponent, "app-application-shell", never, { "navItems": { "alias": "navItems"; "required": true; }; "mobilePaths": { "alias": "mobilePaths"; "required": false; }; "showAlerts": { "alias": "showAlerts"; "required": false; }; "alertCount": { "alias": "alertCount"; "required": false; }; "dashboardPath": { "alias": "dashboardPath"; "required": false; }; "alertsPath": { "alias": "alertsPath"; "required": false; }; "profilePath": { "alias": "profilePath"; "required": false; }; "reportPath": { "alias": "reportPath"; "required": false; }; "showBarcodeTools": { "alias": "showBarcodeTools"; "required": false; }; "workspaceLabel": { "alias": "workspaceLabel"; "required": false; }; }, {}, never, never, true, never>;
}
