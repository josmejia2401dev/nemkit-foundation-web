import * as i0 from "@angular/core";
export declare class EmployeeLoginComponent {
    private api;
    private readonly silent;
    private store;
    private router;
    private roleHome;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    email: string;
    password: string;
    error: import("@angular/core").WritableSignal<string | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    onSubmit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<EmployeeLoginComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<EmployeeLoginComponent, "app-employee-login", never, {}, {}, never, never, true, never>;
}
