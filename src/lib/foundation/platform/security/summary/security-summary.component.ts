import { CommonModule } from "@angular/common";
import { Component, ChangeDetectionStrategy, OnInit, inject, signal } from "@angular/core";
import { PlatformSecurityService, SecuritySummary } from "@foundation/foundation/platform/security/security.service";
import { DECISION_LABELS, reasonLabel } from "@foundation/foundation/platform/security/security.labels";

@Component({
  selector: "app-security-summary",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [CommonModule],
  templateUrl: "./security-summary.component.html",
  styleUrl: "./security-summary.component.css",
})
export class SecuritySummaryComponent implements OnInit {
  private service = inject(PlatformSecurityService);

  readonly decisionLabels = DECISION_LABELS;
  summary = signal<SecuritySummary | null>(null);
  loading = signal(true);
  error = signal("");

  ngOnInit(): void {
    this.load();
  }

  load(): void {
    this.loading.set(true);
    this.error.set("");
    this.service.summary().subscribe({
      next: (response) => {
        this.summary.set(response.data);
        this.loading.set(false);
      },
      error: (error) => {
        this.loading.set(false);
        this.error.set(error?.error?.message || "No se pudo cargar el resumen.");
      },
    });
  }

  reasonLabel = reasonLabel;

  share(count: number): number {
    const rejected = this.summary()?.today.rejected ?? 0;
    return rejected > 0 ? Math.round((count / rejected) * 100) : 0;
  }
}
