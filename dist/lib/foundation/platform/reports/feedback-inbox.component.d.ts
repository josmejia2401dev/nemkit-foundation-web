import { OnInit } from "@angular/core";
import * as i0 from "@angular/core";
type FeedbackType = "bug" | "suggestion" | "other";
type FeedbackStatus = "open" | "reviewed" | "resolved";
interface FeedbackItem {
    id: number;
    _id?: number;
    type: FeedbackType;
    title: string;
    description: string;
    status: FeedbackStatus;
    userSnapshot?: {
        fullName?: string;
        email?: string;
        companyName?: string;
    };
    createdAt: string;
}
/** Bandeja global de reportes de usuarios. Solo el super admin accede aquí. */
export declare class FeedbackInboxComponent implements OnInit {
    readonly pageSize = 10;
    private api;
    private notifications;
    readonly typeLabels: Record<FeedbackType, string>;
    readonly statusLabels: Record<FeedbackStatus, string>;
    readonly statuses: FeedbackStatus[];
    items: import("@angular/core").WritableSignal<FeedbackItem[]>;
    loading: import("@angular/core").WritableSignal<boolean>;
    errorMessage: import("@angular/core").WritableSignal<string>;
    statusFilter: string;
    typeFilter: string;
    search: string;
    selected: import("@angular/core").WritableSignal<FeedbackItem | null>;
    page: import("@angular/core").WritableSignal<number>;
    pageCount: import("@angular/core").WritableSignal<number>;
    total: import("@angular/core").WritableSignal<number>;
    ngOnInit(): void;
    load(): void;
    applyFilters(): void;
    goToPage(page: number): void;
    open(item: FeedbackItem): void;
    close(): void;
    changeStatus(item: FeedbackItem, status: FeedbackStatus): void;
    typeIcon(type: FeedbackType): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<FeedbackInboxComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FeedbackInboxComponent, "app-feedback-inbox", never, {}, {}, never, never, true, never>;
}
export {};
