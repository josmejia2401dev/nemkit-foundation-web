import { Injectable, inject } from '@angular/core';
import { Observable } from 'rxjs';
import { ApiResponse, ApiService, PaginatedResponse } from '../../core/services/api.service';

export type CashWithdrawalReason =
  | 'operating_expense'
  | 'supplier_payment'
  | 'salary_advance'
  | 'owner_withdrawal'
  | 'petty_cash'
  | 'other';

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
  recordedBySnapshot?: { name?: string };
  createdAt?: string;
}

export interface CashWithdrawalSummary {
  totals: { count: number; total: number; average: number };
  byReason: Array<{ reason: CashWithdrawalReason; label: string; count: number; total: number }>;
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

export const CASH_WITHDRAWAL_REASONS: Array<{ value: CashWithdrawalReason; label: string }> = [
  { value: 'owner_withdrawal', label: 'Retiro del propietario' },
  { value: 'petty_cash', label: 'Caja menor' },
  { value: 'operating_expense', label: 'Gasto operativo' },
  { value: 'supplier_payment', label: 'Pago a proveedor' },
  { value: 'salary_advance', label: 'Adelanto de nómina' },
  { value: 'other', label: 'Otro' },
];

export const CASH_WITHDRAWAL_METHODS: Array<{ value: CashWithdrawalMethod; label: string }> = [
  { value: 'cash', label: 'Efectivo' },
  { value: 'transfer', label: 'Transferencia' },
  { value: 'nequi', label: 'Nequi' },
  { value: 'daviplata', label: 'Daviplata' },
  { value: 'card', label: 'Tarjeta' },
];

@Injectable({ providedIn: 'root' })
export class CashWithdrawalsService {
  private readonly api = inject(ApiService);

  list(filters: CashWithdrawalFilters): Observable<PaginatedResponse<CashWithdrawal>> {
    return this.api.list<CashWithdrawal>('/foundation/cash-withdrawals', {
      from: filters.from,
      to: filters.to,
      reason: filters.reason || undefined,
      page: filters.page,
      limit: filters.limit,
    });
  }

  summary(from: string, to: string): Observable<ApiResponse<CashWithdrawalSummary>> {
    return this.api.get<CashWithdrawalSummary>('/foundation/cash-withdrawals/summary', { from, to });
  }

  create(payload: CashWithdrawalPayload): Observable<ApiResponse<CashWithdrawal>> {
    return this.api.post<CashWithdrawal>('/foundation/cash-withdrawals', payload);
  }

  remove(id: number): Observable<ApiResponse<unknown>> {
    return this.api.delete(`/foundation/cash-withdrawals/${id}`);
  }
}
