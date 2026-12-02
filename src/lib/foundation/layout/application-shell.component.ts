import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  HostListener,
  computed,
  inject,
  input,
  signal,
} from "@angular/core";
import { toSignal } from "@angular/core/rxjs-interop";
import {
  NavigationEnd,
  Router,
  RouterLink,
  RouterLinkActive,
  RouterOutlet,
} from "@angular/router";
import { filter, map } from "rxjs";
import { AuthStore } from "@foundation/core/store/auth.store";
import { FOUNDATION_CONFIG } from "@foundation/config/foundation.config";
import { LimitsService } from "@foundation/core/services/limits.service";
import { BackendStatusTagComponent } from "@foundation/shared/components/backend-status-tag/backend-status-tag.component";
import { BarcodeStatusComponent } from "@foundation/shared/barcode/barcode-status/barcode-status.component";
import { BarcodeOverlaysComponent } from "@foundation/shared/barcode/barcode-overlays/barcode-overlays.component";
import { BarcodeDiscoveryBannerComponent } from "@foundation/shared/barcode/barcode-discovery-banner/barcode-discovery-banner.component";

export interface AppNavItem {
  path: string;
  label: string;
  icon: string;
}

@Component({
  selector: "app-application-shell",
  standalone: true,
  imports: [
    CommonModule,
    RouterOutlet,
    RouterLink,
    RouterLinkActive,
    BackendStatusTagComponent,
    BarcodeStatusComponent,
    BarcodeOverlaysComponent,
    BarcodeDiscoveryBannerComponent,
  ],
  templateUrl: "./application-shell.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApplicationShellComponent {
  private readonly store = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly limits = inject(LimitsService);
  readonly product = inject(FOUNDATION_CONFIG).product;

  readonly navItems = input.required<AppNavItem[]>();
  readonly mobilePaths = input<string[]>([]);
  readonly showAlerts = input(false);
  readonly alertCount = input(0);
  readonly dashboardPath = input("/dashboard");
  readonly alertsPath = input("/alerts");
  readonly profilePath = input("/profile");
  readonly reportPath = input("");
  readonly showBarcodeTools = input(true);
  readonly workspaceLabel = input("PLATAFORMA");

  readonly sidebarOpen = signal(false);
  private readonly currentUrl = toSignal(
    this.router.events.pipe(
      filter((event): event is NavigationEnd => event instanceof NavigationEnd),
      map((event) => event.urlAfterRedirects),
    ),
    { initialValue: this.router.url },
  );

  readonly user = this.store.user;
  readonly company = this.store.company;
  readonly today = new Date();

  readonly mobileNavItems = computed(() => {
    const paths = this.mobilePaths().length
      ? this.mobilePaths()
      : this.navItems().map((item) => item.path);
    return this.navItems().filter((item) => paths.includes(item.path)).slice(0, 4);
  });

  readonly currentPage = computed(() => {
    const segments = (this.currentUrl() ?? "").split("/").filter(Boolean);
    const last = segments[segments.length - 1] ?? "";
    if (last === "profile") return "Mi perfil";
    if (last === "feedback") return "Reportar un problema";
    if (last === "feedback-inbox") return "Reportes de usuarios";
    return this.navItems().find((item) => item.path.endsWith(last))?.label ?? "Resumen";
  });

  readonly currentRoleLabel = computed(() => {
    const role = (this.currentUrl() ?? "").split("/").filter(Boolean)[0]?.toUpperCase();
    return this.product.roleLabels[role ?? ""] ?? "Usuario";
  });

  readonly effectiveReportPath = computed(() => {
    if (this.reportPath()) return this.reportPath();
    const rolePath = this.dashboardPath().split("/").filter(Boolean)[0];
    return rolePath ? `/${rolePath}/feedback` : "/foundation/feedback";
  });

  toggleSidebar(): void {
    this.sidebarOpen.update((isOpen) => !isOpen);
  }

  closeSidebar(): void {
    this.sidebarOpen.set(false);
  }

  @HostListener("document:keydown.escape")
  closeSidebarWithEscape(): void {
    if (this.sidebarOpen()) this.closeSidebar();
  }

  logout(): void {
    const loginPath = this.store.loginPath();
    this.limits.clear();
    this.store.clear();
    this.router.navigateByUrl(loginPath);
  }
}
