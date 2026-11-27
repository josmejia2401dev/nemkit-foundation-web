import { HttpContext, HttpContextToken } from '@angular/common/http';
export declare const SKIP_AUTH: HttpContextToken<boolean>;
export declare const SKIP_LOADING: HttpContextToken<boolean>;
export declare const SKIP_ERROR_TOAST: HttpContextToken<boolean>;
/** Evita reintentos en bucle: el reintento por failover ocurre una sola vez. */
export declare const FAILOVER_ATTEMPTED: HttpContextToken<boolean>;
/** Silencia el toast global en pantallas que muestran el error inline. */
export declare const SILENT_AUTH_CONTEXT: HttpContext;
