import { HttpClient } from "@angular/common/http";
import { Injectable, inject } from "@angular/core";
import { Observable, catchError, firstValueFrom, of, timeout } from "rxjs";
import { BackendEndpointService } from "./backend-endpoint.service";
import { AuthStore } from "../store/auth.store";
import { SILENT_AUTH_CONTEXT } from "../http/http-context.tokens";

interface RefreshResponse {
  data?: { accessToken?: string; csrfToken?: string };
}

const RESTORE_TIMEOUT_MS = 15_000;

/**
 * Restaura el access token en memoria al recargar la aplicación usando la
 * cookie HttpOnly `nk_refresh` (y su CSRF `nk_csrf`). No persiste tokens.
 */
@Injectable({ providedIn: "root" })
export class SessionRestoreService {
  private readonly http = inject(HttpClient);
  private readonly endpoint = inject(BackendEndpointService);
  private readonly store = inject(AuthStore);

  async restore(): Promise<void> {
    if (this.store.isLoggedIn() || !this.store.hasStoredSession()) return;

    const refreshUrl = this.store.sessionType() === "employee"
      ? "/foundation/auth/employees/refresh"
      : "/foundation/auth/users/refresh";

    const response: RefreshResponse | null = await firstValueFrom(
      this.http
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
          timeout(RESTORE_TIMEOUT_MS),
          catchError((): Observable<null> => of(null)),
        ),
    );

    const accessToken = response?.data?.accessToken;
    if (accessToken) {
      if (response?.data?.csrfToken) this.store.setCsrfToken(response.data.csrfToken);
      this.store.setAccessToken(accessToken);
    } else {
      this.store.clear();
    }
  }
}
