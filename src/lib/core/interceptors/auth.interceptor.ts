import {
  HttpErrorResponse,
  HttpInterceptorFn,
  HttpRequest,
  HttpHandlerFn,
} from "@angular/common/http";
import { inject } from "@angular/core";
import {
  Observable,
  Subject,
  catchError,
  switchMap,
  take,
  throwError,
} from "rxjs";
import { AuthStore } from "../store/auth.store";
import { ApiService } from "../services/api.service";
import { Router } from "@angular/router";
import { FOUNDATION_CONFIG } from "../../config/foundation.config";
import { SILENT_AUTH_CONTEXT, SKIP_AUTH } from "../http/http-context.tokens";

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

let isRefreshing = false;
const refreshSubject = new Subject<string | null>();

export const authInterceptor: HttpInterceptorFn = (req, next) => {
  const store = inject(AuthStore);
  const api = inject(ApiService);
  const router = inject(Router);
  const config = inject(FOUNDATION_CONFIG);

  if (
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
    if (isRefreshing) return waitForRefresh(preparedReq, next);
    return doRefresh(preparedReq, next, api, store, router);
  }

  // Si ya hay un refresh en curso, esperar
  if (isRefreshing) return waitForRefresh(preparedReq, next);

  // Refresh proactivo si el token está por expirar
  if (store.isTokenExpiringSoon(config.runtime.tokenRefreshThresholdMs)) {
    return doRefresh(preparedReq, next, api, store, router);
  }

  // Token válido
  return next(addToken(preparedReq, token)).pipe(
    catchError((err: HttpErrorResponse) => {
      if (err.status === 401) {
        if (isRefreshing) return waitForRefresh(preparedReq, next);
        return doRefresh(preparedReq, next, api, store, router);
      }
      return throwError(() => err);
    }),
  );
};

function waitForRefresh(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
): Observable<any> {
  return refreshSubject.pipe(
    take(1),
    switchMap((freshToken) => {
      if (!freshToken) return throwError(() => new Error("Refresh failed"));
      return next(addToken(req, freshToken));
    }),
  );
}

function doRefresh(
  req: HttpRequest<unknown>,
  next: HttpHandlerFn,
  api: ApiService,
  store: AuthStore,
  router: Router,
): Observable<any> {
  isRefreshing = true;

  // El empleado refresca contra su propio endpoint.
  const refreshUrl = store.sessionType() === "employee"
    ? "/foundation/auth/employees/refresh"
    : "/foundation/auth/users/refresh";

  return api
    .post<any>(
      refreshUrl,
      {},
      SILENT_AUTH_CONTEXT,
      { headers: { "X-CSRF-Token": store.csrfToken() } },
    )
    .pipe(
      catchError((err) => failRefresh(store, router, err)),
      switchMap((res) => {
        const freshToken = res?.data?.accessToken;
        if (!freshToken) {
          return failRefresh(store, router, new Error("No access token"));
        }
        isRefreshing = false;
        store.setCsrfToken(res?.data?.csrfToken);
        store.updateTokens(freshToken);
        refreshSubject.next(freshToken);
        return next(addToken(req, freshToken));
      }),
    );
}

function failRefresh(
  store: AuthStore,
  router: Router,
  error: unknown,
): Observable<never> {
  isRefreshing = false;
  const loginPath = store.loginPath();
  store.clear();
  refreshSubject.next(null);
  router.navigateByUrl(loginPath);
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
