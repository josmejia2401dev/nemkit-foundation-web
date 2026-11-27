import { CanActivateFn } from "@angular/router";
/**
 * Guard de acceso por rol. Protege un bloque de rutas de un rol concreto.
 * - Si no hay sesión → /login.
 * - Si el usuario no tiene ninguno de los roles permitidos → se le redirige a
 *   SU propio home (no a login), evitando el acceso cruzado por URL.
 *
 * ADMIN puede acceder a los bloques operativos de la empresa. SUPERADMIN tiene
 * su propio espacio de plataforma y no entra al empresa operativa.
 *
 * @param allowed roles de usuario (MAYÚSCULAS) autorizados para el bloque.
 */
export declare function roleGuard(allowed: string[]): CanActivateFn;
