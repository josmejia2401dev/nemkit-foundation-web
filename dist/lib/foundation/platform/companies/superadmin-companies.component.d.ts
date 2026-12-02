import { OnInit } from "@angular/core";
import { PlatformCompany } from "@foundation/foundation/platform/platform.service";
import * as i0 from "@angular/core";
export declare class SuperadminCompaniesComponent implements OnInit {
    readonly pageSize = 10;
    private platform;
    companies: import("@angular/core").WritableSignal<PlatformCompany[]>;
    loading: import("@angular/core").WritableSignal<boolean>;
    page: import("@angular/core").WritableSignal<number>;
    pageCount: import("@angular/core").WritableSignal<number>;
    total: import("@angular/core").WritableSignal<number>;
    search: string;
    ngOnInit(): void;
    reload(): void;
    load(): void;
    goToPage(next: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminCompaniesComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminCompaniesComponent, "app-superadmin-companies", never, {}, {}, never, never, true, never>;
}
