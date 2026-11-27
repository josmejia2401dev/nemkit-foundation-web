import * as i0 from "@angular/core";
export declare class BackendStatusTagComponent {
    private endpoint;
    compact: import("@angular/core").InputSignal<boolean>;
    status: import("@angular/core").WritableSignal<import("@nemkit/foundation-web").EndpointStatus>;
    label: import("@angular/core").Signal<"…" | "Verificando API" | "Secundario" | "Servidor secundario" | "Principal" | "Servidor principal" | "Despertando" | "Despertando servidor" | "Sin conexión">;
    severity: import("@angular/core").Signal<"secondary" | "success" | "warn" | "danger">;
    icon: import("@angular/core").Signal<"pi pi-spin pi-spinner" | "pi pi-check-circle" | "pi pi-clock" | "pi pi-times-circle">;
    tooltip: import("@angular/core").Signal<"Comprobando conexión con la API" | "El servidor secundario está arrancando; el primer request puede tardar hasta 1 minuto" | "No se pudo conectar con ningún servidor. Revisa la red e inténtalo de nuevo" | "Servidor secundario en uso" | "Servidor principal en uso">;
    static ɵfac: i0.ɵɵFactoryDeclaration<BackendStatusTagComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BackendStatusTagComponent, "app-backend-status-tag", never, { "compact": { "alias": "compact"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
