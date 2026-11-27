import { NotificationService } from '../../../core/services/notification.service';
import * as i0 from "@angular/core";
export declare class ToastComponent {
    notificationService: NotificationService;
    getClasses(s: string): string;
    getIcon(s: string): string;
    static ɵfac: i0.ɵɵFactoryDeclaration<ToastComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ToastComponent, "app-toast", never, {}, {}, never, never, true, never>;
}
