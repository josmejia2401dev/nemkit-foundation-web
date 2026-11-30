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
 */
@Component({
  selector: "app-turnstile",
  standalone: true,
  template: `
    @if (siteKey) {
      <div class="turnstile-field">
        <div #host class="turnstile-host"></div>
        @if (scriptError) {
          <p class="turnstile-error" role="alert">
            No pudimos cargar la verificación de seguridad. Recarga la página.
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
      .turnstile-error {
        margin: 0;
        color: #f08a7e;
        font-size: 11px;
        line-height: 1.5;
      }
    `,
  ],
})
export class TurnstileWidgetComponent implements AfterViewInit, OnDestroy {
  @Input() siteKey = "";
  @Input() action = "register";
  @Input() theme: "dark" | "light" | "auto" = "dark";
  @Input() language = "es";

  @Output() tokenChange = new EventEmitter<string>();
  @Output() failed = new EventEmitter<string>();

  @ViewChild("host", { static: true }) host?: ElementRef<HTMLDivElement>;

  scriptError = false;
  private widgetId: string | null = null;

  ngAfterViewInit(): void {
    if (!this.siteKey) return;
    loadTurnstile()
      .then(() => this.render())
      .catch(() => {
        this.scriptError = true;
        this.failed.emit("turnstile-script-failed");
      });
  }

  ngOnDestroy(): void {
    this.removeWidget();
  }

  /** Reinicia el reto para que el usuario pueda resolverlo de nuevo. */
  reset(): void {
    this.tokenChange.emit("");
    if (this.widgetId && window.turnstile) {
      window.turnstile.reset(this.widgetId);
    }
  }

  private render(): void {
    if (!window.turnstile || !this.host?.nativeElement) return;
    this.removeWidget();
    try {
      this.widgetId = window.turnstile.render(this.host.nativeElement, {
        sitekey: this.siteKey,
        action: this.action,
        theme: this.theme,
        language: this.language,
        callback: (token: string) => this.tokenChange.emit(token),
        "expired-callback": () => this.tokenChange.emit(""),
        "timeout-callback": () => this.tokenChange.emit(""),
        "error-callback": (error: string) => {
          this.tokenChange.emit("");
          this.failed.emit(String(error ?? "turnstile-error"));
        },
      });
    } catch (error) {
      this.scriptError = true;
      this.failed.emit(String((error as Error)?.message ?? error));
    }
  }

  private removeWidget(): void {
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
