import { ChangeDetectionStrategy, Component, OnInit, inject, signal } from "@angular/core";
import { SecuritySummaryComponent } from "./summary/security-summary.component";
import { SecurityAuditComponent } from "./audit/security-audit.component";
import { SecurityCountriesComponent } from "./countries/security-countries.component";
import { SecurityBlockedEmailsComponent } from "./blocked-emails/security-blocked-emails.component";
import { SecurityBlockedIpsComponent } from "./blocked-ips/security-blocked-ips.component";
import { SecuritySettingsComponent } from "./settings/security-settings.component";
import { SecurityExceptionsComponent } from "./exceptions/security-exceptions.component";
import { SecurityAdminLogComponent } from "./admin-log/security-admin-log.component";
import { PlatformSecurityService, SecuritySettings } from "./security.service";

type SecurityTab =
  | "summary"
  | "audit"
  | "countries"
  | "emails"
  | "ips"
  | "settings"
  | "exceptions"
  | "log";

@Component({
  selector: "app-superadmin-security",
  standalone: true,
  changeDetection: ChangeDetectionStrategy.OnPush,
  imports: [
    SecuritySummaryComponent,
    SecurityAuditComponent,
    SecurityCountriesComponent,
    SecurityBlockedEmailsComponent,
    SecurityBlockedIpsComponent,
    SecuritySettingsComponent,
    SecurityExceptionsComponent,
    SecurityAdminLogComponent,
  ],
  templateUrl: "./superadmin-security.component.html",
})
export class SuperadminSecurityComponent implements OnInit {
  private readonly security = inject(PlatformSecurityService);

  readonly activeTab = signal<SecurityTab>("summary");
  readonly settings = signal<SecuritySettings | null>(null);
  readonly settingsError = signal(false);

  readonly tabs: Array<{ id: SecurityTab; label: string; icon: string }> = [
    { id: "summary", label: "Resumen", icon: "pi pi-shield" },
    { id: "audit", label: "Intentos", icon: "pi pi-history" },
    { id: "countries", label: "Países", icon: "pi pi-flag" },
    { id: "emails", label: "Correos", icon: "pi pi-envelope" },
    { id: "ips", label: "IPs", icon: "pi pi-globe" },
    { id: "settings", label: "Configuración", icon: "pi pi-sliders-h" },
    { id: "exceptions", label: "Excepciones", icon: "pi pi-key" },
    { id: "log", label: "Bitácora", icon: "pi pi-list" },
  ];

  ngOnInit(): void {
    this.loadStatus();
  }

  loadStatus(): void {
    this.settingsError.set(false);
    this.security.getSettings().subscribe({
      next: (response) => this.settings.set(response.data),
      error: () => this.settingsError.set(true),
    });
  }

  select(tab: SecurityTab): void {
    this.activeTab.set(tab);
  }

  onTabKeydown(event: KeyboardEvent, index: number): void {
    if (!["ArrowRight", "ArrowLeft", "Home", "End"].includes(event.key)) return;
    event.preventDefault();

    const last = this.tabs.length - 1;
    let next = index;
    if (event.key === "ArrowRight") next = index === last ? 0 : index + 1;
    if (event.key === "ArrowLeft") next = index === 0 ? last : index - 1;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = last;

    this.activeTab.set(this.tabs[next].id);
    requestAnimationFrame(() => {
      document.getElementById(`security-tab-${this.tabs[next].id}`)?.focus();
    });
  }
}
