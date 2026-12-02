import { HttpContext } from '@angular/common/http';
import { Observable } from 'rxjs';
import * as i0 from "@angular/core";
export interface ApiResponse<T> {
    success: boolean;
    message: string;
    data: T;
    metadata?: any;
}
export interface PaginationMeta {
    page: number;
    limit: number;
    total?: number;
    totalPages?: number;
}
export interface PaginatedResponse<T> {
    success: boolean;
    data: T[];
    pagination: PaginationMeta;
    metadata?: {
        pagination?: PaginationMeta;
    };
}
export declare class ApiService {
    private http;
    private endpoint;
    /** Getter: cada request se construye contra el nodo activo del balanceador. */
    private get base();
    get<T>(path: string, params?: Record<string, unknown>): Observable<ApiResponse<T>>;
    list<T>(path: string, params?: Record<string, unknown>): Observable<PaginatedResponse<T>>;
    post<T>(path: string, body: unknown, context?: HttpContext): Observable<ApiResponse<T>>;
    put<T>(path: string, body: unknown, context?: HttpContext): Observable<ApiResponse<T>>;
    patch<T>(path: string, body: unknown, context?: HttpContext): Observable<ApiResponse<T>>;
    delete<T>(path: string, context?: HttpContext): Observable<ApiResponse<T>>;
    private toParams;
    static ɵfac: i0.ɵɵFactoryDeclaration<ApiService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ApiService>;
}
