import { OnInit } from "@angular/core";
import { PlatformOverview } from "@foundation/foundation/platform/platform.service";
import * as i0 from "@angular/core";
export declare class SuperadminDashboardComponent implements OnInit {
    private platform;
    data: import("@angular/core").WritableSignal<PlatformOverview | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    ngOnInit(): void;
    load(): void;
    roleLabel(role: string): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminDashboardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminDashboardComponent, "app-superadmin-dashboard", never, {}, {}, never, never, true, never>;
}
