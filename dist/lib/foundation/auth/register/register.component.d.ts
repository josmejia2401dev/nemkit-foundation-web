import * as i0 from "@angular/core";
export declare class RegisterComponent {
    private api;
    private readonly silent;
    private router;
    private store;
    private roleHome;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    fullName: string;
    companyName: string;
    email: string;
    password: string;
    error: import("@angular/core").WritableSignal<string | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    onSubmit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<RegisterComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<RegisterComponent, "app-register", never, {}, {}, never, never, true, never>;
}
