import { DestroyRef, WritableSignal, inject, signal } from "@angular/core";
import { takeUntilDestroyed } from "@angular/core/rxjs-interop";
import { Observable, Subject, catchError, of, switchMap } from "rxjs";
import { PaginatedResponse } from "../../core/services/api.service";

export interface PagedList<T> {
  readonly items: WritableSignal<T[]>;
  readonly page: WritableSignal<number>;
  readonly pageCount: WritableSignal<number>;
  readonly total: WritableSignal<number>;
  readonly loading: WritableSignal<boolean>;
  readonly error: WritableSignal<unknown>;
  load(): void;
  goToPage(page: number): void;
  applyFilters(): void;
}

export interface PagedListOptions {
  limit: number;
  /** Devuelve `false` para cancelar la carga (p. ej. filtros inválidos). */
  beforeLoad?: () => boolean;
  onLoad?: () => void;
  onSuccess?: () => void;
  onError?: (error: unknown) => void;
  clearOnError?: boolean;
}

/**
 * Estado común de un listado paginado: página, total, carga y error.
 * Cancela la petición anterior cuando llega una nueva.
 */
export function pagedList<T>(
  fetchPage: (page: number, limit: number) => Observable<PaginatedResponse<T>>,
  options: PagedListOptions,
): PagedList<T> {
  const destroyRef = inject(DestroyRef);
  const items = signal<T[]>([]);
  const page = signal(1);
  const pageCount = signal(1);
  const total = signal(0);
  const loading = signal(true);
  const error = signal<unknown>(null);
  const requests = new Subject<void>();

  const load = (): void => {
    if (options.beforeLoad && options.beforeLoad() === false) return;
    options.onLoad?.();
    requests.next();
  };

  requests.pipe(
    switchMap(() => {
      loading.set(true);
      error.set(null);
      return fetchPage(page(), options.limit).pipe(
        catchError((err: unknown) => {
          error.set(err);
          loading.set(false);
          if (options.clearOnError) {
            items.set([]);
            total.set(0);
          }
          options.onError?.(err);
          return of(null);
        }),
      );
    }),
    takeUntilDestroyed(destroyRef),
  ).subscribe((response) => {
    if (!response) return;
    const totalPages = Math.max(1, response.pagination?.totalPages ?? 1);
    if (page() > totalPages) {
      page.set(totalPages);
      load();
      return;
    }
    items.set(response.data ?? []);
    total.set(response.pagination?.total ?? response.data?.length ?? 0);
    pageCount.set(totalPages);
    loading.set(false);
    options.onSuccess?.();
  });

  return {
    items,
    page,
    pageCount,
    total,
    loading,
    error,
    load,
    goToPage: (next: number) => {
      if (next < 1 || next > pageCount()) return;
      page.set(next);
      load();
    },
    applyFilters: () => {
      page.set(1);
      load();
    },
  };
}
