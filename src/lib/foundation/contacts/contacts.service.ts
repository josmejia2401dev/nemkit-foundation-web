import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { ApiResponse, ApiService, PaginatedResponse } from '../../core/services/api.service';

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

function normalize(row: RawContact, kind: 'customer' | 'supplier'): Contact {
  return {
    id: row.id ?? 0,
    kind: row.kind ?? kind,
    code: row.code ?? '',
    name: row.name ?? row.fullName ?? '',
    documentNumber: row.documentNumber ?? '',
    phone: row.phone ?? '',
    email: row.email ?? '',
    address: row.address ?? '',
    status: row.status ?? 'active',
  };
}

@Injectable({ providedIn: 'root' })
export class ContactsService {
  private readonly api = inject(ApiService);

  list(kind: ContactKind, query: Record<string, unknown> = {}): Observable<PaginatedResponse<Contact>> {
    if (kind === 'contacts') {
      return this.api.list<RawContact>('/foundation/contacts', query).pipe(
        map((response) => ({
          ...response,
          data: (response.data ?? []).map((row) => normalize(row, (row.kind ?? 'customer') as 'customer' | 'supplier')),
        })),
      );
    }
    const normalizedKind = kind === 'customers' ? 'customer' : 'supplier';
    return this.api.list<RawContact>(`/foundation/${kind}`, query).pipe(
      map((response) => ({
        ...response,
        data: (response.data ?? []).map((row) => normalize(row, normalizedKind)),
      })),
    );
  }

  create(kind: ContactKind, input: ContactInput): Observable<ApiResponse<RawContact>> {
    return this.api.post<RawContact>(`/foundation/${kind}`, this.payload(kind, input));
  }

  update(kind: ContactKind, id: number, input: ContactInput): Observable<ApiResponse<RawContact>> {
    return this.api.put<RawContact>(`/foundation/${kind}/${id}`, this.payload(kind, input));
  }

  setStatus(kind: ContactKind, id: number, status: ContactStatus): Observable<ApiResponse<RawContact>> {
    return this.api.patch<RawContact>(`/foundation/${kind}/${id}/status`, { status });
  }

  private payload(kind: ContactKind, input: ContactInput): Record<string, unknown> {
    const body: Record<string, unknown> = {
      documentNumber: input.documentNumber?.trim() ?? '',
      phone: input.phone?.trim() ?? '',
      email: input.email?.trim() ?? '',
      address: input.address?.trim() ?? '',
    };
    if (kind === 'suppliers') body['name'] = input.name.trim();
    else body['fullName'] = input.name.trim();
    return body;
  }
}
