import { OnInit } from "@angular/core";
import { PlatformCompanyDetail } from "@foundation/foundation/platform/platform.service";
import * as i0 from "@angular/core";
export declare class SuperadminCompanyDetailComponent implements OnInit {
    private platform;
    private route;
    company: import("@angular/core").WritableSignal<PlatformCompanyDetail | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    private get companyId();
    ngOnInit(): void;
    load(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminCompanyDetailComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminCompanyDetailComponent, "app-superadmin-company-detail", never, {}, {}, never, never, true, never>;
}
