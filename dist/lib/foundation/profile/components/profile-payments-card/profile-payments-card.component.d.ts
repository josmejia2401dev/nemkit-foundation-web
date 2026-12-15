import { OnInit } from "@angular/core";
import { PaymentRecord, PaymentStatus } from "../../../../core/services/billing.service";
import * as i0 from "@angular/core";
/** Historial de pagos/facturas del titular de la empresa. */
export declare class ProfilePaymentsCardComponent implements OnInit {
    readonly pageSize = 5;
    private readonly billing;
    readonly payments: import("@angular/core").WritableSignal<PaymentRecord[]>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly page: import("@angular/core").WritableSignal<number>;
    readonly pageCount: import("@angular/core").WritableSignal<number>;
    readonly total: import("@angular/core").WritableSignal<number>;
    readonly errorMessage: import("@angular/core").WritableSignal<string>;
    ngOnInit(): void;
    load(): void;
    goToPage(page: number): void;
    planLabel(payment: PaymentRecord): string;
    statusLabel(status: PaymentStatus): string;
    formatMoney(value: number | undefined, currency?: string): string;
    formatDate(value: string | null | undefined): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfilePaymentsCardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfilePaymentsCardComponent, "app-profile-payments-card", never, {}, {}, never, never, true, never>;
}
