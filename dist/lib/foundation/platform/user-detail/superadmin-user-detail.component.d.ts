import { OnInit } from "@angular/core";
import { PlatformUser } from "@foundation/foundation/platform/platform.service";
import * as i0 from "@angular/core";
export declare class SuperadminUserDetailComponent implements OnInit {
    private platform;
    private route;
    user: import("@angular/core").WritableSignal<PlatformUser | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    ngOnInit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminUserDetailComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminUserDetailComponent, "app-superadmin-user-detail", never, {}, {}, never, never, true, never>;
}
