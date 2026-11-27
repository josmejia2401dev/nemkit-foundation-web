import { OnDestroy } from "@angular/core";
import * as i0 from "@angular/core";
export declare class VerifyEmailComponent implements OnDestroy {
    private api;
    private readonly silent;
    private store;
    private router;
    private route;
    private roleHome;
    readonly product: import("@nemkit/foundation-web").FoundationProductPreset;
    email: string;
    code: string;
    error: import("@angular/core").WritableSignal<string | null>;
    notice: import("@angular/core").WritableSignal<string | null>;
    loading: import("@angular/core").WritableSignal<boolean>;
    resendLoading: import("@angular/core").WritableSignal<boolean>;
    cooldown: import("@angular/core").WritableSignal<number>;
    private timer;
    ngOnDestroy(): void;
    submit(): void;
    resend(): void;
    private startCooldown;
    private messageFor;
    static ɵfac: i0.ɵɵFactoryDeclaration<VerifyEmailComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<VerifyEmailComponent, "app-verify-email", never, {}, {}, never, never, true, never>;
}
