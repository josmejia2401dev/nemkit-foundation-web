import {
  HttpErrorResponse,
  HttpEvent,
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
} from "@angular/common/http";
import { inject } from "@angular/core";
import { Observable, catchError, switchMap, throwError } from "rxjs";
import { AuthStore } from "../store/auth.store";
import { Router } from "@angular/router";
import { FOUNDATION_CONFIG } from "../../config/foundation.config";
import { SKIP_AUTH } from "../http/http-context.tokens";
import { BackendEndpointService } from "../services/backend-endpoint.service";
import { SessionRestoreService } from "../services/session-restore.service";

const PUBLIC_PATHS = [
  "/foundation/auth/users/login",
  "/foundation/auth/users/register",
  "/foundation/auth/users/refresh",
  "/foundation/auth/users/forgot-password",
  "/foundation/auth/users/reset-password",
  "/foundation/auth/users/verify-email",
  "/foundation/auth/users/resend-verification",
  "/foundation/auth/employees/login",
  "/foundation/auth/employees/refresh",
  "/foundation/auth/employees/forgot-password",
  "/foundation/auth/employees/reset-password",
  // El contenido legal viaja en el frontend; el endpoint sigue público para
  // clientes API y no debe expulsar a /login si alguien lo consulta.
  "/foundation/legal/documents",
];

const MUTATING_METHODS = new Set(["POST", "PUT", "PATCH", "DELETE"]);

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(AuthStore);
  const restore = inject(SessionRestoreService);
  const endpoints = inject(BackendEndpointService);
  const router = inject(Router);
  const config = inject(FOUNDATION_CONFIG);

  if (
    !endpoints.resolveBase(req.url) ||
    req.context.get(SKIP_AUTH) ||
    PUBLIC_PATHS.some((p) => req.url.includes(p))
  )
    return next(req);

  const preparedReq = addCsrfToken(req, store);
  const token = store.accessToken();

  if (!token) {
    // Tras recargar la página solo hay usuario/sesión guardados: se intenta
    // restaurar el access token con la cookie HttpOnly antes de expulsar.
    if (!store.hasStoredSession()) {
      const loginPath = store.loginPath();
      store.clear();
      router.navigateByUrl(loginPath);
      return throwError(() => new Error("No token"));
    }
    return refreshAndRetry(preparedReq, next, restore, store, router);
  }

  // Refresh proactivo si el token está por expirar
  if (store.isTokenExpiringSoon(config.runtime.tokenRefreshThresholdMs)) {
    return refreshAndRetry(preparedReq, next, restore, store, router);
  }

  // Token válido
  return next(addToken(preparedReq, token)).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        return refreshAndRetry(preparedReq, next, restore, store, router);
      }
      return throwError(() => err);
    }),
  );
};

function refreshAndRetry(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  restore: SessionRestoreService,
  store: AuthStore,
  router: Router,
): Observable<HttpEvent<unknown>> {
  return restore.refresh().pipe(
    catchError((error) => failRefresh(store, router, restore, error)),
    switchMap((freshToken) => next(addToken(req, freshToken))),
    catchError((error) => failRefresh(store, router, restore, error)),
  );
}

function failRefresh(
  store: AuthStore,
  router: Router,
  restore: SessionRestoreService,
  error: unknown,
): Observable<never> {
  if (restore.isInvalidSessionError(error)) {
    const loginPath = store.loginPath();
    store.clear();
    router.navigateByUrl(loginPath);
  }
  return throwError(() => error);
}

function addCsrfToken(
  req: HttpRequest<unknown>,
  store: AuthStore,
): HttpRequest<unknown> {
  if (!MUTATING_METHODS.has(req.method.toUpperCase())) return req;
  if (req.headers.has("X-CSRF-Token")) return req;
  const csrf = store.csrfToken();
  if (!csrf) return req;
  return req.clone({ setHeaders: { "X-CSRF-Token": csrf } });
}

function addToken(
  req: HttpRequest<unknown>,
  token: string,
): HttpRequest<unknown> {
  return req.clone({ setHeaders: { Authorization: `Bearer ${token}` } });
}
