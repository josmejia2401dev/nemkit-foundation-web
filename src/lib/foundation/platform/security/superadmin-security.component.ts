import { Component, ChangeDetectionStrategy, signal } from "@angular/core";
import { SecuritySummaryComponent } from "./summary/security-summary.component";
import { SecurityAuditComponent } from "./audit/security-audit.component";
import { SecurityCountriesComponent } from "./countries/security-countries.component";
import { SecurityBlockedEmailsComponent } from "./blocked-emails/security-blocked-emails.component";
import { SecurityBlockedIpsComponent } from "./blocked-ips/security-blocked-ips.component";
import { SecuritySettingsComponent } from "./settings/security-settings.component";
import { SecurityExceptionsComponent } from "./exceptions/security-exceptions.component";
import { SecurityAdminLogComponent } from "./admin-log/security-admin-log.component";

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
export class SuperadminSecurityComponent {
  activeTab = signal<SecurityTab>("summary");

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

  select(tab: SecurityTab): void {
    this.activeTab.set(tab);
  }
}
