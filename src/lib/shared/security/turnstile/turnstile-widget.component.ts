import {
  AfterViewInit,
  Component,
  ElementRef,
  EventEmitter,
  Input,
  OnDestroy,
  Output,
  ViewChild,
} from "@angular/core";

interface TurnstileApi {
  render(element: HTMLElement, options: Record<string, unknown>): string;
  execute(widgetId?: string): Promise<string> | void;
  reset(widgetId?: string): void;
  remove(widgetId?: string): void;
}

declare global {
  interface Window {
    turnstile?: TurnstileApi;
  }
}

const SCRIPT_ID = "nemkit-turnstile-script";
const SCRIPT_SRC =
  "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";

let scriptPromise: Promise<void> | null = null;

/** Carga el script de Turnstile una sola vez por sesión del navegador. */
function loadTurnstile(): Promise<void> {
  if (typeof window === "undefined") return Promise.reject(new Error("no-window"));
  if (window.turnstile) return Promise.resolve();
  if (scriptPromise) return scriptPromise;

  scriptPromise = new Promise<void>((resolve, reject) => {
    const existing = document.getElementById(SCRIPT_ID) as HTMLScriptElement | null;
    if (existing) {
      existing.addEventListener("load", () => resolve(), { once: true });
      existing.addEventListener("error", () => reject(new Error("turnstile-script-failed")), { once: true });
      return;
    }
    const script = document.createElement("script");
    script.id = SCRIPT_ID;
    script.src = SCRIPT_SRC;
    script.async = true;
    script.defer = true;
    script.onload = () => resolve();
    script.onerror = () => {
      scriptPromise = null;
      reject(new Error("turnstile-script-failed"));
    };
    document.head.appendChild(script);
  });

  return scriptPromise;
}

/**
 * Widget compartido de Cloudflare Turnstile.
 *
 * `tokenChange` emite el token cuando el reto se resuelve y una cadena vacía
 * cuando expira o se reinicia. El consumidor decide cómo enviarlo al backend.
 *
 * Con `execution="execute"` el widget no resuelve el reto al montarse: espera a
 * que el consumidor llame a `execute()`. Así entrar a una página no consume
 * verificaciones ni muestra desafíos; solo se ejecuta cuando hay intención real
 * (por ejemplo, al enviar el registro).
 */
@Component({
  selector: "app-turnstile",
  standalone: true,
  template: `
    @if (siteKey) {
      <div class="turnstile-field" [class.turnstile-field--inline]="execution === 'execute'">
        <div #host class="turnstile-host" [class.turnstile-host--hidden]="!!errorCode"></div>
        @if (errorCode) {
          <p class="turnstile-error" role="alert">
            No pudimos cargar la verificación de seguridad ({{ errorCode }}).
            <button type="button" class="turnstile-retry" (click)="retry()">Reintentar</button>
          </p>
        }
      </div>
    }
  `,
  styles: [
    `
      .turnstile-field {
        display: flex;
        flex-direction: column;
        gap: 6px;
        min-height: 66px;
      }
      .turnstile-host {
        min-height: 65px;
      }
      .turnstile-field--inline {
        min-height: 0;
      }
      .turnstile-field--inline .turnstile-host {
        min-height: 0;
      }
      .turnstile-host--hidden {
        display: none;
      }
      .turnstile-error {
        margin: 0;
        color: #f08a7e;
        font-size: 11px;
        line-height: 1.5;
      }
      .turnstile-retry {
        margin-left: 4px;
        padding: 0;
        border: 0;
        background: none;
        color: inherit;
        font: inherit;
        text-decoration: underline;
        cursor: pointer;
      }
    `,
  ],
})
export class TurnstileWidgetComponent implements AfterViewInit, OnDestroy {
  @Input() siteKey = "";
  @Input() action = "register";
  @Input() theme: "dark" | "light" | "auto" = "dark";
  @Input() language = "es";
  /** `execute` difiere el reto hasta que el consumidor llame a `execute()`. */
  @Input() execution: "render" | "execute" = "render";

  @Output() tokenChange = new EventEmitter<string>();
  @Output() failed = new EventEmitter<string>();

  @ViewChild("host") host?: ElementRef<HTMLDivElement>;

  errorCode = "";
  private widgetId: string | null = null;
  private token = "";
  private pendingExecute: {
    resolve: (token: string) => void;
    reject: (error: Error) => void;
  } | null = null;

  ngAfterViewInit(): void {
    if (!this.siteKey) return;
    this.mount(0);
  }

  ngOnDestroy(): void {
    this.removeWidget();
  }

  /** Reinicia el reto para que el usuario pueda resolverlo de nuevo. */
  reset(): void {
    this.token = "";
    this.settleExecute("");
    this.tokenChange.emit("");
    if (this.widgetId && window.turnstile) {
      window.turnstile.reset(this.widgetId);
    }
  }

  /**
   * Resuelve el reto y devuelve el token. Solo se usa con
   * `execution="execute"`; es idempotente si ya hay un token vigente.
   */
  execute(): Promise<string> {
    if (!this.siteKey) return Promise.resolve("");
    if (this.token) return Promise.resolve(this.token);
    if (!this.widgetId || !window.turnstile) {
      return Promise.reject(new Error("widget-unavailable"));
    }

    return new Promise<string>((resolve, reject) => {
      this.pendingExecute = { resolve, reject };
      try {
        const result = window.turnstile!.execute(this.widgetId!) as unknown;
        // La API nueva devuelve una promesa; la antigua resuelve por callback.
        if (result && typeof (result as Promise<string>).then === "function") {
          (result as Promise<string>).then(
            (token) => this.settleExecute(token),
            (error) =>
              this.settleExecute(
                "",
                error instanceof Error ? error : new Error(String(error)),
              ),
          );
        }
      } catch (error) {
        this.settleExecute(
          "",
          error instanceof Error ? error : new Error(String(error)),
        );
      }
    });
  }

  /** Cierra la ejecución pendiente (token, reinicio o error). */
  private settleExecute(token: string, error?: Error): void {
    const pending = this.pendingExecute;
    if (!pending) return;
    this.pendingExecute = null;
    if (error || !token) {
      pending.reject(error ?? new Error("turnstile-token-missing"));
      return;
    }
    pending.resolve(token);
  }

  /** Reintenta el montaje tras un fallo de red o del propio widget. */
  retry(): void {
    this.errorCode = "";
    this.removeWidget();
    this.mount(0);
  }

  /**
   * Monta el widget. `#host` vive dentro de `@if (siteKey)`, así que puede
   * tardar un frame en existir: se reintenta antes de declarar el fallo.
   */
  private mount(attempt: number): void {
    if (!this.siteKey) return;
    loadTurnstile()
      .then(() => {
        if (!this.host?.nativeElement) {
          if (attempt < 3) {
            requestAnimationFrame(() => this.mount(attempt + 1));
            return;
          }
          this.fail("widget-host-missing");
          return;
        }
        this.render();
      })
      .catch(() => this.fail("script-load-failed"));
  }

  private render(): void {
    if (!window.turnstile || !this.host?.nativeElement) {
      this.fail("widget-unavailable");
      return;
    }
    this.removeWidget();
    try {
      this.widgetId = window.turnstile.render(this.host.nativeElement, {
        sitekey: this.siteKey,
        action: this.action,
        theme: this.theme,
        language: this.language,
        execution: this.execution,
        appearance: this.execution === "execute" ? "interaction-only" : "always",
        callback: (token: string) => {
          this.token = token;
          this.settleExecute(token);
          this.tokenChange.emit(token);
        },
        "expired-callback": () => {
          this.token = "";
          this.tokenChange.emit("");
          this.fail("expired");
        },
        "timeout-callback": () => this.fail("timeout"),
        "error-callback": (error: string) => this.fail(String(error ?? "turnstile-error")),
      });
    } catch (error) {
      this.fail(String((error as Error)?.message ?? error));
    }
  }

  /** Deja el widget en estado de error visible en vez de fallar en silencio. */
  private fail(code: string): void {
    this.token = "";
    this.settleExecute("", new Error(code));
    this.tokenChange.emit("");
    this.errorCode = code;
    this.failed.emit(code);
  }

  private removeWidget(): void {
    this.settleExecute("", new Error("widget-removed"));
    if (this.widgetId && window.turnstile) {
      try {
        window.turnstile.remove(this.widgetId);
      } catch {
        /* el widget ya no existe */
      }
    }
    this.widgetId = null;
  }
}
