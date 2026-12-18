import {
  ChangeDetectionStrategy,
  Component,
  inject,
} from "@angular/core";
import { DatePipe } from "@angular/common";
import { PushDeviceSessionService } from "../push-session.service";
import { PushDevice, PushPlatform } from "../push.service";

@Component({
  selector: "app-push-notifications-card",
  standalone: true,
  imports: [DatePipe],
  templateUrl: "./push-notifications-card.component.html",
  styleUrl: "./push-notifications-card.component.css",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class PushNotificationsCardComponent {
  readonly state = inject(PushDeviceSessionService);

  isCurrent(device: PushDevice): boolean {
    return device.id === this.state.currentDeviceId();
  }

  platformIcon(platform: PushPlatform): string {
    if (platform === "android" || platform === "ios") return "pi pi-mobile";
    if (platform === "desktop") return "pi pi-desktop";
    return "pi pi-tablet";
  }
}
