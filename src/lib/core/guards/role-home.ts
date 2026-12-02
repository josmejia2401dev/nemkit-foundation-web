/**
 * Resolución del "home" (ruta inicial) según el rol principal del usuario.
 * El front enruta a cada usuario a su espacio de rol. El backend es quien
 * autoriza de verdad; esto es navegación/UX.
 */
import { Injectable, inject } from "@angular/core";
import {
  FOUNDATION_CONFIG,
  FoundationProductPreset,
} from "@foundation/config/foundation.config";

/** Rol efectivo (el de mayor prioridad que tenga el usuario). */
export function primaryRole(
  roles: string[] | undefined | null,
  rolePriority: string[],
): string | null {
  if (!roles || roles.length === 0) return null;
  for (const role of rolePriority) {
    if (roles.includes(role)) return role;
  }
  return null;
}

/** Ruta home del usuario según su rol principal. `/login` si no hay rol. */
export function homeForRoles(
  roles: string[] | undefined | null,
  product: FoundationProductPreset,
): string {
  const role = primaryRole(roles, product.rolePriority);
  return (role && product.roleHome[role]) || "/login";
}

/** Acceso configurado del producto a la resolución de roles. */
@Injectable({ providedIn: "root" })
export class RoleHomeService {
  private readonly config = inject(FOUNDATION_CONFIG);

  primaryRole(roles: string[] | undefined | null): string | null {
    return primaryRole(roles, this.config.product.rolePriority);
  }

  homeForRoles(roles: string[] | undefined | null): string {
    return homeForRoles(roles, this.config.product);
  }
}
