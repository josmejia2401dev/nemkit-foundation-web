import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, inject, OnInit, signal } from "@angular/core";
import { ActivatedRoute, RouterLink } from "@angular/router";
import { PlatformService, PlatformUser } from "../platform.service";
import { injectBusinessTypeLabel } from "../business-type-label";

@Component({
  selector: "app-superadmin-user-detail",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule, RouterLink],
  templateUrl: "./superadmin-user-detail.component.html",
})
export class SuperadminUserDetailComponent implements OnInit {
  private platform = inject(PlatformService);
  readonly businessTypeLabel = injectBusinessTypeLabel();
  private route = inject(ActivatedRoute);

  user = signal<PlatformUser | null>(null);
  loading = signal(true);

  ngOnInit(): void {
    const id = Number(this.route.snapshot.paramMap.get("id"));
    this.platform.getUser(id).subscribe({
      next: (response) => {
        this.user.set(response.data);
        this.loading.set(false);
      },
      error: () => this.loading.set(false),
    });
  }
}
