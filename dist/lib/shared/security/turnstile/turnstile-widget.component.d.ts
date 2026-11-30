import { AfterViewInit, ElementRef, EventEmitter, OnDestroy } from "@angular/core";
import * as i0 from "@angular/core";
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
/**
 * Widget compartido de Cloudflare Turnstile.
 *
 * `tokenChange` emite el token cuando el reto se resuelve y una cadena vacía
 * cuando expira o se reinicia. El consumidor decide cómo enviarlo al backend.
 */
export declare class TurnstileWidgetComponent implements AfterViewInit, OnDestroy {
    siteKey: string;
    action: string;
    theme: "dark" | "light" | "auto";
    language: string;
    tokenChange: EventEmitter<string>;
    failed: EventEmitter<string>;
    host?: ElementRef<HTMLDivElement>;
    errorCode: string;
    private widgetId;
    ngAfterViewInit(): void;
    ngOnDestroy(): void;
    /** Reinicia el reto para que el usuario pueda resolverlo de nuevo. */
    reset(): void;
    /** Reintenta el montaje tras un fallo de red o del propio widget. */
    retry(): void;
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
    static ɵcmp: i0.ɵɵComponentDeclaration<TurnstileWidgetComponent, "app-turnstile", never, { "siteKey": { "alias": "siteKey"; "required": false; }; "action": { "alias": "action"; "required": false; }; "theme": { "alias": "theme"; "required": false; }; "language": { "alias": "language"; "required": false; }; }, { "tokenChange": "tokenChange"; "failed": "failed"; }, never, never, true, never>;
}
export {};
