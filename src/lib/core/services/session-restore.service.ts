import { HttpClient, HttpErrorResponse } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, finalize, firstValueFrom, map, shareReplay, timeout } from "rxjs";
import { BackendEndpointService } from "./backend-endpoint.service";
import { AuthStore } from "../store/auth.store";
import { SILENT_AUTH_CONTEXT } from "../http/http-context.tokens";

interface RefreshResponse {
  data?: { accessToken?: string; csrfToken?: string };
}

const RESTORE_TIMEOUT_MS = 15_000;
const NO_TOKEN_ERROR = "No access token";

/**
 * Restaura el access token en memoria al recargar la aplicación usando la
 * cookie HttpOnly `nk_refresh` (y su CSRF `nk_csrf`). No persiste tokens.
 */
@Injectable({ providedIn: "root" })
export class SessionRestoreService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = inject(BackendEndpointService);
  private readonly store = inject(AuthStore);

  /** Error que invalida la sesión: 401/403 del refresh o respuesta sin token. */
  isInvalidSessionError(error: unknown): boolean {
    if (error instanceof HttpErrorResponse) return error.status === 401 || error.status === 403;
    return error instanceof Error && error.message === NO_TOKEN_ERROR;
  }
  private inFlight$: Observable<string> | null = null;

  /**
   * Renueva el access token con la cookie HttpOnly. Comparte una sola petición
   * entre llamadores concurrentes y actualiza el store al resolverse.
   */
  refresh(): Observable<string> {
    if (!this.inFlight$) {
      const refreshUrl = this.store.sessionType() === "employee"
        ? "/foundation/auth/employees/refresh"
        : "/foundation/auth/users/refresh";
      this.inFlight$ = this.http
        .post<RefreshResponse>(
          `${this.endpoint.apiUrl}${refreshUrl}`,
          {},
          {
            withCredentials: true,
            headers: { "X-CSRF-Token": this.store.csrfToken() },
            context: SILENT_AUTH_CONTEXT,
          },
        )
        .pipe(
          map((response) => {
            const accessToken = response?.data?.accessToken;
            if (!accessToken) throw new Error(NO_TOKEN_ERROR);
            if (response.data?.csrfToken) this.store.setCsrfToken(response.data.csrfToken);
            this.store.setAccessToken(accessToken);
            return accessToken;
          }),
          finalize(() => { this.inFlight$ = null; }),
          shareReplay({ bufferSize: 1, refCount: false }),
        );
    }
    return this.inFlight$;
  }

  async restore(): Promise<void> {
    if (this.store.isLoggedIn() || !this.store.hasStoredSession()) return;

    try {
      await firstValueFrom(this.refresh().pipe(timeout(RESTORE_TIMEOUT_MS)));
    } catch (error) {
      // Solo una sesión rechazada se borra; un corte de red o un timeout la conserva.
      if (this.isInvalidSessionError(error)) this.store.clear();
    }
  }
}


