import { OnInit } from "@angular/core";
import { PaymentRecord, PaymentStatus } from "../../../core/services/billing.service";
import * as i0 from "@angular/core";
/** Facturación global de la plataforma: pagos registrados por el sistema externo. */
export declare class SuperadminPaymentsComponent implements OnInit {
    readonly pageSize = 10;
    private readonly billing;
    readonly statusLabels: Record<PaymentStatus, string>;
    readonly statuses: PaymentStatus[];
    payments: import("@angular/core").WritableSignal<PaymentRecord[]>;
    loading: import("@angular/core").WritableSignal<boolean>;
    errorMessage: import("@angular/core").WritableSignal<string>;
    selected: import("@angular/core").WritableSignal<PaymentRecord | null>;
    page: import("@angular/core").WritableSignal<number>;
    pageCount: import("@angular/core").WritableSignal<number>;
    total: import("@angular/core").WritableSignal<number>;
    statusFilter: string;
    planFilter: string;
    search: string;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    open(payment: PaymentRecord): void;
    close(): void;
    statusLabel(status: PaymentStatus): string;
    methodLabel(method: string | undefined): string;
    planLabel(payment: PaymentRecord): string;
    formatMoney(value: number | undefined, currency?: string): string;
    formatDate(value: string | null | undefined): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<SuperadminPaymentsComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<SuperadminPaymentsComponent, "app-superadmin-payments", never, {}, {}, never, never, true, never>;
}
