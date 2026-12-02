import { OnInit, OnDestroy } from "@angular/core";
import { LoadingService } from '@foundation/core/services/loading.service';
import * as i0 from "@angular/core";
export declare class LoadingBarComponent implements OnInit, OnDestroy {
    loading: LoadingService;
    private router;
    private routerSubscription?;
    ngOnInit(): void;
    ngOnDestroy(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<LoadingBarComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<LoadingBarComponent, "app-loading-bar", never, {}, {}, never, never, true, never>;
}
