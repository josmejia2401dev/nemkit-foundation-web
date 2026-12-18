import { CommonModule } from "@angular/common";
import {
  ChangeDetectionStrategy,
  Component,
  DestroyRef,
  HostListener,
  OnInit,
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
import { filter, finalize, map } from "rxjs";
import { ApiService } from "../../core/services/api.service";
import { SILENT_AUTH_CONTEXT } from "../../core/http/http-context.tokens";
import { AuthStore } from "../../core/store/auth.store";
import { FOUNDATION_CONFIG } from "../../config/foundation.config";
import { LimitsService } from "../../core/services/limits.service";
import { PushActivationBannerComponent } from "../push/push-activation-banner/push-activation-banner.component";
import { PushInboxService } from "../push/push-inbox.service";
import { PushNotificationDetailDialogComponent } from "../push/push-notification-detail-dialog/push-notification-detail-dialog.component";
import { PushNotificationsBellComponent } from "../push/push-notifications-bell/push-notifications-bell.component";
import { PushDeviceSessionService } from "../push/push-session.service";
import { BackendStatusTagComponent } from "../../shared/components/backend-status-tag/backend-status-tag.component";
import { BarcodeStatusComponent } from "../../shared/barcode/barcode-status/barcode-status.component";
import { BarcodeOverlaysComponent } from "../../shared/barcode/barcode-overlays/barcode-overlays.component";
import { BarcodeDiscoveryBannerComponent } from "../../shared/barcode/barcode-discovery-banner/barcode-discovery-banner.component";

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
    PushActivationBannerComponent,
    PushNotificationDetailDialogComponent,
    PushNotificationsBellComponent,
  ],
  templateUrl: "./application-shell.component.html",
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class ApplicationShellComponent implements OnInit {
  private readonly store = inject(AuthStore);
  private readonly router = inject(Router);
  private readonly limits = inject(LimitsService);
  private readonly api = inject(ApiService);
  private readonly silent = SILENT_AUTH_CONTEXT;
  private readonly pushSession = inject(PushDeviceSessionService);
  private readonly pushInbox = inject(PushInboxService);
  private readonly destroyRef = inject(DestroyRef);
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

  ngOnInit(): void {
    this.destroyRef.onDestroy(() => {
      this.pushSession.stop();
      this.pushInbox.stop();
    });
    void this.pushSession.start();
    void this.pushInbox.start();
  }

  @HostListener("document:visibilitychange")
  onVisibilityChange(): void {
    this.pushSession.onVisibilityChange();
    this.pushInbox.onVisibilityChange();
  }

  @HostListener("window:online")
  onOnline(): void {
    this.pushSession.onOnline();
    this.pushInbox.onOnline();
  }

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

  readonly isDashboard = computed(() => {
    const current = (this.currentUrl() ?? "").split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    const dashboard = this.dashboardPath().split(/[?#]/)[0].replace(/\/+$/, "") || "/";
    return current === dashboard;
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
    const endpoint = this.store.sessionType() === "employee"
      ? "/foundation/auth/employees/logout"
      : "/foundation/auth/users/logout";

    // Revoca la sesión en el backend antes de limpiar el estado local. Si la
    // llamada falla (sin red, token vencido) el finalize limpia igualmente.
    this.api
      .post<any>(endpoint, {}, this.silent)
      .pipe(
        finalize(() => {
          this.limits.clear();
          this.store.clear();
          this.router.navigateByUrl(loginPath);
        }),
      )
      .subscribe({ error: () => undefined });
  }
}
