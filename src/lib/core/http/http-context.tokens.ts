import { HttpContext, HttpContextToken } from '@angular/common/http';

export const SKIP_AUTH = new HttpContextToken<boolean>(() => false);
export const SKIP_LOADING = new HttpContextToken<boolean>(() => false);
export const SKIP_ERROR_TOAST = new HttpContextToken<boolean>(() => false);
/** Evita reintentos en bucle: el reintento por failover ocurre una sola vez. */
export const FAILOVER_ATTEMPTED = new HttpContextToken<boolean>(() => false);

/** Silencia el toast global en pantallas que muestran el error inline. */
export const SILENT_AUTH_CONTEXT = new HttpContext().set(SKIP_ERROR_TOAST, true);
