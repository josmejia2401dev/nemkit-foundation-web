import { OnInit } from "@angular/core";
import { BlockedIp, BlockedIpKind } from "@foundation/foundation/platform/security/security.service";
import * as i0 from "@angular/core";
export declare class SecurityBlockedIpsComponent implements OnInit {
    readonly pageSize = 10;
    readonly blockReasons: {
        value: string;
        label: string;
    }[];
    private service;
    private notifications;
    items: import("@angular/core").WritableSignal<BlockedIp[]>;
    loading: import("@angular/core").WritableSignal<boolean>;
    error: import("@angular/core").WritableSignal<string>;
    page: import("@angular/core").WritableSignal<number>;
    pageCount: import("@angular/core").WritableSignal<number>;
    total: import("@angular/core").WritableSignal<number>;
    search: string;
    kind: string;
    status: string;
    dialogOpen: import("@angular/core").WritableSignal<boolean>;
    saving: import("@angular/core").WritableSignal<boolean>;
    dialogError: import("@angular/core").WritableSignal<string>;
    form: {
        kind: BlockedIpKind;
        value: string;
        reason: string;
        country: string;
        expiresAt: string;
        notes: string;
    };
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    openCreate(): void;
    closeDialog(): void;
    save(): void;
    toggleStatus(item: BlockedIp): void;
    remove(item: BlockedIp): void;
    private emptyForm;
    static ɵfac: i0.ɵɵFactoryDeclaration<SecurityBlockedIpsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SecurityBlockedIpsComponent, "app-security-blocked-ips", never, {}, {}, never, never, true, never>;
}
