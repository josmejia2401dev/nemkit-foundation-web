import { HttpInterceptorFn } from "@angular/common/http";
/**
 * Interceptor que muestra toast automáticamente en errores HTTP.
 * No intercepta 401 (eso lo maneja auth.interceptor).
 */
export declare const errorInterceptor: HttpInterceptorFn;
