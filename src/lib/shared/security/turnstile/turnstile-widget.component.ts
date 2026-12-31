import {
  AfterViewInit,
  ChangeDetectionStrategy,
  Component,
  ElementRef,
  OnDestroy,
  ViewChild,
  input,
  output,
  signal,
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
      script.remove();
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
  templateUrl: "./turnstile-widget.component.html",
  styleUrl: "./turnstile-widget.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TurnstileWidgetComponent implements AfterViewInit, OnDestroy {
  readonly siteKey = input("");
  readonly action = input("register");
  readonly theme = input<"dark" | "light" | "auto">("dark");
  readonly language = input("es");
  /** `execute` difiere el reto hasta que el consumidor llame a `execute()`. */
  readonly execution = input<"render" | "execute">("render");

  readonly tokenChange = output<string>();
  readonly failed = output<string>();

  @ViewChild("host") host?: ElementRef<HTMLDivElement>;

  readonly errorCode = signal("");
  private widgetId: string | null = null;
  private token = "";
  private ready: Promise<void> | null = null;
  private resolveReady: (() => void) | null = null;
  private rejectReady: ((error: Error) => void) | null = null;
  private pendingExecute: {
    resolve: (token: string) => void;
    reject: (error: Error) => void;
  } | null = null;

  ngAfterViewInit(): void {
    if (!this.siteKey()) return;
    this.createReady();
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
   * `execution="execute"`; es idempotente si ya hay un token vigente. Si el
   * widget aún se está montando (script de Cloudflare en vuelo), espera su
   * montaje antes de rendirse para no perder el envío del formulario.
   */
  async execute(): Promise<string> {
    if (!this.siteKey()) return "";
    if (this.token) return this.token;
    if (!this.widgetId || !window.turnstile) {
      if (this.ready) {
        try {
          await this.ready;
        } catch {
          /* el montaje falló; se informa abajo */
        }
      }
    }
    if (this.token) return this.token;
    if (!this.widgetId || !window.turnstile) {
      throw new Error(this.errorCode() || "widget-unavailable");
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
    this.errorCode.set("");
    this.removeWidget();
    this.createReady();
    this.mount(0);
  }

  /** Promesa que se resuelve cuando el widget queda listo para ejecutarse. */
  private createReady(): void {
    this.ready = new Promise<void>((resolve, reject) => {
      this.resolveReady = resolve;
      this.rejectReady = reject;
    });
    // Evita rechazos no capturados cuando nadie llama a execute().
    this.ready.catch(() => undefined);
  }

  /**
   * Monta el widget. `#host` vive dentro de `@if (siteKey)`, así que puede
   * tardar un frame en existir: se reintenta antes de declarar el fallo.
   */
  private mount(attempt: number): void {
    if (!this.siteKey()) return;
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
        sitekey: this.siteKey(),
        action: this.action(),
        theme: this.theme(),
        language: this.language(),
        execution: this.execution(),
        appearance: this.execution() === "execute" ? "interaction-only" : "always",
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
      const resolve = this.resolveReady;
      this.resolveReady = null;
      this.rejectReady = null;
      resolve?.();
    } catch (error) {
      this.fail(String((error as Error)?.message ?? error));
    }
  }

  /** Deja el widget en estado de error visible en vez de fallar en silencio. */
  private fail(code: string): void {
    this.token = "";
    this.settleExecute("", new Error(code));
    const reject = this.rejectReady;
    this.resolveReady = null;
    this.rejectReady = null;
    reject?.(new Error(code));
    this.tokenChange.emit("");
    this.errorCode.set(code);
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
