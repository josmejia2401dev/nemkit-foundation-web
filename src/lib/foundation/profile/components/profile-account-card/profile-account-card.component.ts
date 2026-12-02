import { CommonModule } from "@angular/common";
import { ChangeDetectionStrategy, Component, input } from "@angular/core";
import { UserProfile } from "../../profile.models";

/** Detalles de la cuenta y roles del usuario. */
@Component({
  selector: "app-profile-account-card",
  standalone: true,
  imports: [CommonModule],
  templateUrl: "./profile-account-card.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ProfileAccountCardComponent {
  readonly user = input.required<UserProfile>();
}
