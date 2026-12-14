import { AfterViewInit, ElementRef, OnDestroy } from "@angular/core";
import * as i0 from "@angular/core";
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
export declare class TurnstileWidgetComponent implements AfterViewInit, OnDestroy {
    readonly siteKey: import("@angular/core").InputSignal<string>;
    readonly action: import("@angular/core").InputSignal<string>;
    readonly theme: import("@angular/core").InputSignal<"dark" | "light" | "auto">;
    readonly language: import("@angular/core").InputSignal<string>;
    /** `execute` difiere el reto hasta que el consumidor llame a `execute()`. */
    readonly execution: import("@angular/core").InputSignal<"render" | "execute">;
    readonly tokenChange: import("@angular/core").OutputEmitterRef<string>;
    readonly failed: import("@angular/core").OutputEmitterRef<string>;
    host?: ElementRef<HTMLDivElement>;
    readonly errorCode: import("@angular/core").WritableSignal<string>;
    private widgetId;
    private token;
    private ready;
    private resolveReady;
    private rejectReady;
    private pendingExecute;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    /** Reinicia el reto para que el usuario pueda resolverlo de nuevo. */
    reset(): void;
    /**
     * Resuelve el reto y devuelve el token. Solo se usa con
     * `execution="execute"`; es idempotente si ya hay un token vigente. Si el
     * widget aún se está montando (script de Cloudflare en vuelo), espera su
     * montaje antes de rendirse para no perder el envío del formulario.
     */
    execute(): Promise<string>;
    /** Cierra la ejecución pendiente (token, reinicio o error). */
    private settleExecute;
    /** Reintenta el montaje tras un fallo de red o del propio widget. */
    retry(): void;
    /** Promesa que se resuelve cuando el widget queda listo para ejecutarse. */
    private createReady;
    /**
     * Monta el widget. `#host` vive dentro de `@if (siteKey)`, así que puede
     * tardar un frame en existir: se reintenta antes de declarar el fallo.
     */
    private mount;
    private render;
    /** Deja el widget en estado de error visible en vez de fallar en silencio. */
    private fail;
    private removeWidget;
    static ɵfac: i0.ɵɵFactoryDeclaration<TurnstileWidgetComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<TurnstileWidgetComponent, "app-turnstile", never, { "siteKey": { "alias": "siteKey"; "required": false; "isSignal": true; }; "action": { "alias": "action"; "required": false; "isSignal": true; }; "theme": { "alias": "theme"; "required": false; "isSignal": true; }; "language": { "alias": "language"; "required": false; "isSignal": true; }; "execution": { "alias": "execution"; "required": false; "isSignal": true; }; }, { "tokenChange": "tokenChange"; "failed": "failed"; }, never, never, true, never>;
}
export {};
