import { CanActivateFn } from "@angular/router";
/**
 * Redirige la ruta raíz al espacio del rol del usuario autenticado.
 * Sin sesión → /login.
 */
export declare const rootRedirectGuard: CanActivateFn;
