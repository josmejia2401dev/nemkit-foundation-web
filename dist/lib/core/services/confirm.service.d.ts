import * as i0 from "@angular/core";
export interface ConfirmOptions {
    title: string;
    message: string;
    confirmLabel?: string;
    cancelLabel?: string;
    severity?: 'danger' | 'warn' | 'info';
}
export declare class ConfirmService {
    visible: import("@angular/core").WritableSignal<boolean>;
    options: import("@angular/core").WritableSignal<ConfirmOptions>;
    private resolveFn;
    /**
     * Muestra un dialog de confirmación y retorna una Promise<boolean>.
     *
     * Uso:
     *   const confirmed = await this.confirm.ask({ title: 'Delete?', message: 'This cannot be undone.' });
     *   if (confirmed) { ... }
     */
    ask(options: ConfirmOptions): Promise<boolean>;
    accept(): void;
    reject(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ConfirmService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<ConfirmService>;
}
