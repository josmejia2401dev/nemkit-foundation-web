import { inject } from "@angular/core";
import { CanActivateFn, Router } from "@angular/router";
import { AuthStore } from "@foundation/core/store/auth.store";
import { RoleHomeService } from "./role-home";

/**
 * Redirige la ruta raíz al espacio del rol del usuario autenticado.
 * Sin sesión → /login.
 */
export const rootRedirectGuard: CanActivateFn = () => {
  const store = inject(AuthStore);
  const router = inject(Router);
  const roleHome = inject(RoleHomeService);

  if (!store.isLoggedIn()) {
    router.navigateByUrl(store.loginPath());
    return false;
  }
  router.navigateByUrl(roleHome.homeForRoles(store.user()?.roles));
  return false;
};
