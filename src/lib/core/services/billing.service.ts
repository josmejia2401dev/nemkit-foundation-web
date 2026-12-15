import { Injectable, inject } from "@angular/core";
import { Observable, map } from "rxjs";
import { ApiService, PaginatedResponse } from "./api.service";

export type PaymentStatus = "pending" | "paid" | "failed" | "cancelled";

export interface PaymentRecord {
  id: number;
  _id?: number;
  userId: number;
  userSnapshot?: {
    fullName?: string;
    email?: string;
    companyName?: string;
  };
  planCode: string;
  planName?: string;
  period?: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  method?: string;
  reference?: string;
  notes?: string;
  paidAt?: string | null;
  createdAt?: string;
  updatedAt?: string;
}

export interface PaymentInstructions {
  provider: string;
  providerLabel: string;
  phone: string;
  reference: string;
  configured: boolean;
  instructions: string;
}

export interface PaymentQuery {
  page?: number;
  limit?: number;
  status?: string;
  planCode?: string;
  search?: string;
}

/** Facturación: instrucciones de pago del titular y consulta de pagos. */
@Injectable({ providedIn: "root" })
export class BillingService {
  private readonly api = inject(ApiService);

  instructions(): Observable<PaymentInstructions> {
    return this.api
      .get<PaymentInstructions>("/foundation/payments/instructions")
      .pipe(map((response) => response.data));
  }

  listMine(query: PaymentQuery = {}): Observable<PaginatedResponse<PaymentRecord>> {
    return this.api.list<PaymentRecord>("/foundation/payments", { ...query });
  }

  listAll(query: PaymentQuery = {}): Observable<PaginatedResponse<PaymentRecord>> {
    return this.api.list<PaymentRecord>("/foundation/sys/payments", { ...query });
  }
}
