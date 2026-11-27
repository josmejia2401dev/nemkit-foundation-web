import * as i0 from "@angular/core";
type FeedbackType = "bug" | "suggestion" | "other";
/**
 * Formulario transversal para reportar bugs, hallazgos o sugerencias.
 * Disponible para cualquier usuario autenticado desde su espacio de trabajo.
 */
export declare class FeedbackComponent {
    private api;
    private notifications;
    readonly types: Array<{
        value: FeedbackType;
        label: string;
        icon: string;
    }>;
    type: FeedbackType;
    title: string;
    description: string;
    saving: import("@angular/core").WritableSignal<boolean>;
    sent: import("@angular/core").WritableSignal<boolean>;
    submit(): void;
    reset(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<FeedbackComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<FeedbackComponent, "app-feedback", never, {}, {}, never, never, true, never>;
}
export {};
