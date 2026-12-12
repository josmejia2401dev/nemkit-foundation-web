import { Routes } from "@angular/router";

export interface FoundationAuthRouteOptions {
  supportsEmailVerification?: boolean;
  supportsEmployeeLogin?: boolean;
}

/** Rutas de autenticación compartidas, filtradas por capacidades del producto. */
export function createFoundationAuthRoutes(
  options: FoundationAuthRouteOptions = {},
): Routes {
  const routes: Routes = [
    {
      path: "login",
      loadComponent: () =>
        import("./login/login.component").then(
          (module) => module.LoginComponent,
        ),
    },
    {
      path: "register",
      loadComponent: () =>
        import("./register/register.component").then(
          (module) => module.RegisterComponent,
        ),
    },
    {
      path: "forgot-password",
      loadComponent: () =>
        import("./forgot-password/forgot-password.component").then(
          (module) => module.ForgotPasswordComponent,
        ),
    },
    {
      path: "reset-password",
      loadComponent: () =>
        import("./reset-password/reset-password.component").then(
          (module) => module.ResetPasswordComponent,
        ),
    },
  ];

  if (options.supportsEmailVerification !== false) {
    routes.push({
      path: "verify-email",
      loadComponent: () =>
        import("./verify-email/verify-email.component").then(
          (module) => module.VerifyEmailComponent,
        ),
    });
  }

  if (options.supportsEmployeeLogin !== false) {
    routes.push(
      {
        path: "employee/login",
        loadComponent: () =>
          import("./employee-login/employee-login.component").then(
            (module) => module.EmployeeLoginComponent,
          ),
      },
      {
        path: "employee/forgot-password",
        loadComponent: () =>
          import("./forgot-password/forgot-password.component").then(
            (module) => module.ForgotPasswordComponent,
          ),
      },
      {
        path: "employee/reset-password",
        loadComponent: () =>
          import("./reset-password/reset-password.component").then(
            (module) => module.ResetPasswordComponent,
          ),
      },
    );
  }

  return routes;
}

/** Compatibilidad: todas las rutas disponibles. */
export const foundationAuthRoutes: Routes = createFoundationAuthRoutes();
