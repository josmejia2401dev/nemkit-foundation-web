import { FoundationProductPreset } from "@foundation/config/foundation.config";
import * as i0 from "@angular/core";
/** Rol efectivo (el de mayor prioridad que tenga el usuario). */
export declare function primaryRole(roles: string[] | undefined | null, rolePriority: string[]): string | null;
/** Ruta home del usuario según su rol principal. `/login` si no hay rol. */
export declare function homeForRoles(roles: string[] | undefined | null, product: FoundationProductPreset): string;
/** Acceso configurado del producto a la resolución de roles. */
export declare class RoleHomeService {
    private readonly config;
    primaryRole(roles: string[] | undefined | null): string | null;
    homeForRoles(roles: string[] | undefined | null): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<RoleHomeService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<RoleHomeService>;
}
