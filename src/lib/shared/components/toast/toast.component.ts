import { Component, ChangeDetectionStrategy, inject } from "@angular/core";
import { NotificationService } from '@foundation/core/services/notification.service';

@Component({
  selector: 'app-toast',
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  templateUrl: './toast.component.html',
  styleUrl: './toast.component.css',
})
export class ToastComponent {
  readonly notificationService = inject(NotificationService);

  getIcon(severity: string): string {
    switch (severity) {
      case 'success': return 'pi pi-check-circle';
      case 'error': return 'pi pi-times-circle';
      case 'warn': return 'pi pi-exclamation-triangle';
      default: return 'pi pi-info-circle';
    }
  }
}
