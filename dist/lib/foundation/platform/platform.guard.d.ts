import { CanActivateFn } from "@angular/router";
/**
 * Guard EXCLUSIVO del super administrador. A diferencia de `roleGuard`, NO deja
 * pasar a un ADMIN de empresa: el espacio de plataforma es solo para SUPERADMIN.
 * - Sin sesión → /login.
 * - Con sesión pero sin rol SUPERADMIN → a su propio home.
 */
export declare const superadminGuard: CanActivateFn;
