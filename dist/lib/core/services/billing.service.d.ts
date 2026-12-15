import { Observable } from "rxjs";
import { PaginatedResponse } from "./api.service";
import * as i0 from "@angular/core";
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
export declare class BillingService {
    private readonly api;
    instructions(): Observable<PaymentInstructions>;
    listMine(query?: PaymentQuery): Observable<PaginatedResponse<PaymentRecord>>;
    listAll(query?: PaymentQuery): Observable<PaginatedResponse<PaymentRecord>>;
    static ɵfac: i0.ɵɵFactoryDeclaration<BillingService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<BillingService>;
}
