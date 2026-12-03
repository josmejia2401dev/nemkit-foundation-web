import { OnInit } from "@angular/core";
import { CashWithdrawal, CashWithdrawalMethod, CashWithdrawalReason, CashWithdrawalSummary } from './cash-withdrawals.service';
import * as i0 from "@angular/core";
export declare class CashWithdrawalsPageComponent implements OnInit {
    readonly pageSize = 10;
    readonly reasons: {
        value: CashWithdrawalReason;
        label: string;
    }[];
    readonly methods: {
        value: CashWithdrawalMethod;
        label: string;
    }[];
    private readonly service;
    private readonly confirm;
    private readonly notifications;
    private readonly formBuilder;
    private readonly destroyRef;
    readonly records: import("@angular/core").WritableSignal<CashWithdrawal[]>;
    readonly summary: import("@angular/core").WritableSignal<CashWithdrawalSummary | null>;
    readonly loading: import("@angular/core").WritableSignal<boolean>;
    readonly saving: import("@angular/core").WritableSignal<boolean>;
    readonly page: import("@angular/core").WritableSignal<number>;
    readonly total: import("@angular/core").WritableSignal<number>;
    readonly dialogOpen: import("@angular/core").WritableSignal<boolean>;
    from: string;
    to: string;
    reason: CashWithdrawalReason | "";
    dateError: import("@angular/core").WritableSignal<boolean>;
    readonly form: import("@angular/forms").FormGroup<{
        amount: import("@angular/forms").FormControl<number>;
        date: import("@angular/forms").FormControl<string>;
        reason: import("@angular/forms").FormControl<"operating_expense" | "supplier_payment" | "salary_advance" | "owner_withdrawal" | "petty_cash" | "other">;
        beneficiary: import("@angular/forms").FormControl<string>;
        method: import("@angular/forms").FormControl<"cash" | "transfer" | "nequi" | "daviplata" | "card">;
        reference: import("@angular/forms").FormControl<string>;
        notes: import("@angular/forms").FormControl<string>;
    }>;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    openForm(): void;
    save(): void;
    cancel(withdrawal: CashWithdrawal): Promise<void>;
    formatMoney(value: number): string;
    reasonLabel(reason: string): string;
    methodLabel(method: string): string;
    private validRange;
    private today;
    private monthStart;
    private dateString;
    static ɵfac: i0.ɵɵFactoryDeclaration<CashWithdrawalsPageComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<CashWithdrawalsPageComponent, "app-foundation-cash-withdrawals", never, {}, {}, never, never, true, never>;
}
