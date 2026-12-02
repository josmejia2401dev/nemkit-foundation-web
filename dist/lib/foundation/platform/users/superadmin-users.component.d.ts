import { OnInit } from "@angular/core";
import { PlatformUser } from "@foundation/foundation/platform/platform.service";
import * as i0 from "@angular/core";
export declare class SuperadminUsersComponent implements OnInit {
    readonly pageSize = 10;
    private platform;
    users: import("@angular/core").WritableSignal<PlatformUser[]>;
    loading: import("@angular/core").WritableSignal<boolean>;
    page: import("@angular/core").WritableSignal<number>;
    pageCount: import("@angular/core").WritableSignal<number>;
    total: import("@angular/core").WritableSignal<number>;
    search: string;
    kind: string;
    ngOnInit(): void;
    reload(): void;
    load(): void;
    goToPage(next: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminUsersComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminUsersComponent, "app-superadmin-users", never, {}, {}, never, never, true, never>;
}
