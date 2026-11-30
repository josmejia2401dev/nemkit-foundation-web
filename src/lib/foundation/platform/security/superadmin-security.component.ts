import { Component, signal } from "@angular/core";
import { SecuritySummaryComponent } from "./summary/security-summary.component";
import { SecurityAuditComponent } from "./audit/security-audit.component";
import { SecurityBlockedEmailsComponent } from "./blocked-emails/security-blocked-emails.component";
import { SecurityBlockedIpsComponent } from "./blocked-ips/security-blocked-ips.component";

type SecurityTab = "summary" | "audit" | "emails" | "ips";

@Component({
  selector: "app-superadmin-security",
  standalone: true,
  imports: [
    SecuritySummaryComponent,
    SecurityAuditComponent,
    SecurityBlockedEmailsComponent,
    SecurityBlockedIpsComponent,
  ],
  templateUrl: "./superadmin-security.component.html",
})
export class SuperadminSecurityComponent {
  activeTab = signal<SecurityTab>("summary");

  readonly tabs: Array<{ id: SecurityTab; label: string; icon: string }> = [
    { id: "summary", label: "Resumen", icon: "pi pi-shield" },
    { id: "audit", label: "Registros", icon: "pi pi-history" },
    { id: "emails", label: "Correos bloqueados", icon: "pi pi-envelope" },
    { id: "ips", label: "IPs bloqueadas", icon: "pi pi-globe" },
  ];

  select(tab: SecurityTab): void {
    this.activeTab.set(tab);
  }
}
