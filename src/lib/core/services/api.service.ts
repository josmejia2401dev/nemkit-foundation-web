import { HttpClient, HttpContext, HttpParams } from '@angular/common/http';
import { Injectable, inject } from '@angular/core';
import { Observable, map } from 'rxjs';
import { BackendEndpointService } from './backend-endpoint.service';

export interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
  metadata?: {
    requestId?: string | null;
    pagination?: PaginationMeta;
    /** Contador adicional de la bandeja push. */
    unread?: number;
  };
}
export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNext: boolean;
  hasPrev: boolean;
}
export interface PaginatedResponse<T> {
  success: boolean;
  data: T[];
  pagination: PaginationMeta;
  metadata?: { pagination?: PaginationMeta };
}
export interface ApiRequestOptions {
  headers?: Record<string, string>;
}

@Injectable({ providedIn: 'root' })
export class ApiService {
  private http = inject(HttpClient);
  private endpoint = inject(BackendEndpointService);

  /** Getter: cada request se construye contra el nodo activo del balanceador. */
  private get base(): string {
    return this.endpoint.apiUrl;
  }

  get<T>(path: string, params?: Record<string, unknown>, context?: HttpContext): Observable<ApiResponse<T>> {
    return this.http.get<ApiResponse<T>>(`${this.base}${path}`, {
      params: this.toParams(params),
      context,
      withCredentials: true,
    });
  }

  list<T>(path: string, params?: Record<string, unknown>): Observable<PaginatedResponse<T>> {
    return this.http.get<PaginatedResponse<T>>(`${this.base}${path}`, {
      params: this.toParams(params),
      withCredentials: true,
    }).pipe(
      // El backend entrega la paginación en `metadata.pagination`; las pantallas
      // del foundation la consumen en la raíz. Se normaliza una sola vez aquí.
      map((response) => ({
        ...response,
        pagination: response.pagination
          ?? response.metadata?.pagination
          ?? {
            page: 1,
            limit: response.data?.length ?? 0,
            total: response.data?.length ?? 0,
            totalPages: 1,
            hasNext: false,
            hasPrev: false,
          },
      })),
    );
  }

  post<T>(
    path: string,
    body: unknown,
    context?: HttpContext,
    options?: ApiRequestOptions,
  ): Observable<ApiResponse<T>> {
    return this.http.post<ApiResponse<T>>(`${this.base}${path}`, body, {
      context,
      headers: options?.headers,
      withCredentials: true,
    });
  }

  put<T>(
    path: string,
    body: unknown,
    context?: HttpContext,
    options?: ApiRequestOptions,
  ): Observable<ApiResponse<T>> {
    return this.http.put<ApiResponse<T>>(`${this.base}${path}`, body, {
      context,
      headers: options?.headers,
      withCredentials: true,
    });
  }

  patch<T>(
    path: string,
    body: unknown,
    context?: HttpContext,
    options?: ApiRequestOptions,
  ): Observable<ApiResponse<T>> {
    return this.http.patch<ApiResponse<T>>(`${this.base}${path}`, body, {
      context,
      headers: options?.headers,
      withCredentials: true,
    });
  }

  delete<T>(
    path: string,
    context?: HttpContext,
    options?: ApiRequestOptions,
  ): Observable<ApiResponse<T>> {
    return this.http.delete<ApiResponse<T>>(`${this.base}${path}`, {
      context,
      headers: options?.headers,
      withCredentials: true,
    });
  }

  private toParams(params?: Record<string, unknown>): HttpParams {
    let p = new HttpParams();
    if (!params) return p;
    for (const [k, v] of Object.entries(params)) {
      if (v !== undefined && v !== null && v !== '') p = p.set(k, String(v));
    }
    return p;
  }
}
