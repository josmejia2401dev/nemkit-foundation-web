import { OnInit } from "@angular/core";
import { AdminLogEntry } from "@foundation/foundation/platform/security/security.service";
import { adminActionLabel } from "@foundation/foundation/platform/security/security.labels";
import * as i0 from "@angular/core";
export declare class SecurityAdminLogComponent implements OnInit {
    readonly pageSize = 10;
    private service;
    items: import("@angular/core").WritableSignal<AdminLogEntry[]>;
    loading: import("@angular/core").WritableSignal<boolean>;
    error: import("@angular/core").WritableSignal<string>;
    page: import("@angular/core").WritableSignal<number>;
    pageCount: import("@angular/core").WritableSignal<number>;
    total: import("@angular/core").WritableSignal<number>;
    action: string;
    entity: string;
    from: string;
    to: string;
    selected: import("@angular/core").WritableSignal<AdminLogEntry | null>;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    clearFilters(): void;
    goToPage(page: number): void;
    openDetail(item: AdminLogEntry): void;
    closeDetail(): void;
    actionLabel: typeof adminActionLabel;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityAdminLogComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityAdminLogComponent, "app-security-admin-log", never, {}, {}, never, never, true, never>;
}
