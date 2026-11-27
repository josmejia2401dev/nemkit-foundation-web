import { HttpInterceptorFn } from '@angular/common/http';
/**
 * Reintenta una sola vez las lecturas contra el otro nodo cuando el activo
 * falla por red o proxy. Nunca reintenta escrituras: el usuario decide si
 * repite la acción, así no se duplican ventas, compras ni pagos.
 */
export declare const failoverInterceptor: HttpInterceptorFn;
