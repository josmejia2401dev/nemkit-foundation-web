import { Observable } from 'rxjs';
import { ApiResponse, PaginatedResponse } from '../../core/services/api.service';
import * as i0 from "@angular/core";
export type ContactKind = 'customers' | 'suppliers' | 'contacts';
export type ContactStatus = 'active' | 'inactive';
export interface Contact {
    id: number;
    kind: 'customer' | 'supplier';
    code?: string;
    name: string;
    documentNumber?: string;
    phone?: string;
    email?: string;
    address?: string;
    status: ContactStatus;
}
export interface ContactInput {
    name: string;
    documentNumber?: string;
    phone?: string;
    email?: string;
    address?: string;
}
interface RawContact {
    id?: number;
    code?: string;
    name?: string;
    fullName?: string;
    documentNumber?: string;
    phone?: string;
    email?: string;
    address?: string;
    status?: ContactStatus;
    kind?: 'customer' | 'supplier';
}
export declare class ContactsService {
    private readonly api;
    list(kind: ContactKind, query?: Record<string, unknown>): Observable<PaginatedResponse<Contact>>;
    create(kind: ContactKind, input: ContactInput): Observable<ApiResponse<RawContact>>;
    update(kind: ContactKind, id: number, input: ContactInput): Observable<ApiResponse<RawContact>>;
    setStatus(kind: ContactKind, id: number, status: ContactStatus): Observable<ApiResponse<RawContact>>;
    private payload;
    static ɵfac: i0.ɵɵFactoryDeclaration<ContactsService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ContactsService>;
}
export {};
