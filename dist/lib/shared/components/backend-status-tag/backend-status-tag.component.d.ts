import * as i0 from "@angular/core";
export declare class BackendStatusTagComponent {
    private endpoint;
    compact: import("@angular/core").InputSignal<boolean>;
    status: import("@angular/core").WritableSignal<import("@nemkit/foundation-web").EndpointStatus>;
    label: import("@angular/core").Signal<string>;
    severity: import("@angular/core").Signal<"success" | "warn" | "danger" | "secondary">;
    icon: import("@angular/core").Signal<"pi pi-spin pi-spinner" | "pi pi-check-circle" | "pi pi-clock" | "pi pi-times-circle">;
    tooltip: import("@angular/core").Signal<string>;
    static ɵfac: i0.ɵɵFactoryDeclaration<BackendStatusTagComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BackendStatusTagComponent, "app-backend-status-tag", never, { "compact": { "alias": "compact"; "required": false; "isSignal": true; }; }, {}, never, never, true, never>;
}
