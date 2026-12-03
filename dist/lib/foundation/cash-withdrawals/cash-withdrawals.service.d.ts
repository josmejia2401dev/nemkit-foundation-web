import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../../core/services/api.service';
import * as i0 from "@angular/core";
export type CashWithdrawalReason = 'operating_expense' | 'supplier_payment' | 'salary_advance' | 'owner_withdrawal' | 'petty_cash' | 'other';
export type CashWithdrawalMethod = 'cash' | 'transfer' | 'nequi' | 'daviplata' | 'card';
export interface CashWithdrawal {
    id: number;
    date: string;
    amount: number;
    reason: CashWithdrawalReason;
    beneficiary: string;
    method: CashWithdrawalMethod;
    reference: string;
    notes: string;
    recordedById?: number;
    recordedBySnapshot?: {
        name?: string;
    };
    createdAt?: string;
}
export interface CashWithdrawalSummary {
    totals: {
        count: number;
        total: number;
        average: number;
    };
    byReason: Array<{
        reason: CashWithdrawalReason;
        label: string;
        count: number;
        total: number;
    }>;
}
export interface CashWithdrawalFilters {
    from?: string;
    to?: string;
    reason?: CashWithdrawalReason | '';
    page?: number;
    limit?: number;
}
export interface CashWithdrawalPayload {
    date: string;
    amount: number;
    reason: CashWithdrawalReason;
    beneficiary?: string;
    method?: CashWithdrawalMethod;
    reference?: string;
    notes?: string;
}
export declare const CASH_WITHDRAWAL_REASONS: Array<{
    value: CashWithdrawalReason;
    label: string;
}>;
export declare const CASH_WITHDRAWAL_METHODS: Array<{
    value: CashWithdrawalMethod;
    label: string;
}>;
export declare class CashWithdrawalsService {
    private readonly api;
    list(filters: CashWithdrawalFilters): Observable<PaginatedResponse<CashWithdrawal>>;
    summary(from: string, to: string): Observable<ApiResponse<CashWithdrawalSummary>>;
    create(payload: CashWithdrawalPayload): Observable<ApiResponse<CashWithdrawal>>;
    remove(id: number): Observable<ApiResponse<unknown>>;
    static ɵfac: i0.ɵɵFactoryDeclaration<CashWithdrawalsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<CashWithdrawalsService>;
}
