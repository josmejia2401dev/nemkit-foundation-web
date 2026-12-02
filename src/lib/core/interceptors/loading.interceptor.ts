import { HttpInterceptorFn } from '@angular/common/http';
import { inject } from '@angular/core';
import { finalize, timeout } from 'rxjs';
import { FOUNDATION_CONFIG } from '@foundation/config/foundation.config';
import { LoadingService } from '@foundation/core/services/loading.service';
import { SKIP_LOADING } from '@foundation/core/http/http-context.tokens';

export const loadingInterceptor: HttpInterceptorFn = (req, next) => {
  if (req.context.get(SKIP_LOADING)) return next(req);

  const loading = inject(LoadingService);
  const config = inject(FOUNDATION_CONFIG);
  loading.start();
  return next(req).pipe(
    // El primer request contra Render puede durar todo el cold start, así que
    // el corte cubre ese escenario y no solo la latencia normal.
    timeout(config.runtime.coldStartTimeoutMs + 15_000),
    finalize(() => loading.stop()),
  );
};
