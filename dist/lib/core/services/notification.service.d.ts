import * as i0 from "@angular/core";
export interface Notification {
    id: number;
    severity: 'success' | 'info' | 'warn' | 'error';
    summary: string;
    detail?: string;
    life?: number;
}
export declare class NotificationService {
    notifications: import("@angular/core").WritableSignal<Notification[]>;
    success(summary: string, detail?: string): void;
    info(summary: string, detail?: string): void;
    warn(summary: string, detail?: string): void;
    error(summary: string, detail?: string): void;
    remove(id: number): void;
    private add;
    static ɵfac: i0.ɵɵFactoryDeclaration<NotificationService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<NotificationService>;
}
