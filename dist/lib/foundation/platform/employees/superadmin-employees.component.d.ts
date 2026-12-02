import { OnInit } from "@angular/core";
import { PlatformEmployee } from "@foundation/foundation/platform/platform.service";
import * as i0 from "@angular/core";
export declare class SuperadminEmployeesComponent implements OnInit {
    readonly pageSize = 10;
    private readonly platform;
    readonly employees: import("@angular/core").WritableSignal<PlatformEmployee[]>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly page: import("@angular/core").WritableSignal<number>;
    readonly pageCount: import("@angular/core").WritableSignal<number>;
    readonly total: import("@angular/core").WritableSignal<number>;
    search: string;
    role: string;
    status: string;
    recordStatus: string;
    readonly roleOptions: {
        value: string;
        label: string;
    }[];
    ngOnInit(): void;
    reload(): void;
    load(): void;
    goToPage(next: number): void;
    roleLabel(role: string): string;
    statusLabel(employee: PlatformEmployee): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminEmployeesComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminEmployeesComponent, "app-superadmin-employees", never, {}, {}, never, never, true, never>;
}
