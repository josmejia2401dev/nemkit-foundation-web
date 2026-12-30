// Configuración del producto y providers del foundation.
export * from "./lib/config/foundation.config";
export * from "./lib/config/foundation.providers";

// Core: guards, endpoint, interceptores, servicios y sesión.
export * from "./lib/core/auth/password-policy";
export * from "./lib/core/guards/role-home";
export * from "./lib/core/guards/role.guard";
export * from "./lib/core/guards/root-redirect.guard";
export * from "./lib/core/http/backend-endpoint.policy";
export * from "./lib/core/http/http-context.tokens";
export * from "./lib/core/interceptors/auth.interceptor";
export * from "./lib/core/interceptors/error.interceptor";
export * from "./lib/core/interceptors/failover.interceptor";
export * from "./lib/core/interceptors/loading.interceptor";
export * from "./lib/core/services/api.service";
export * from "./lib/core/services/backend-endpoint.service";
export * from "./lib/core/services/billing.service";
export * from "./lib/core/services/confirm.service";
export * from "./lib/core/services/limits.service";
export * from "./lib/core/services/loading.service";
export * from "./lib/core/services/notification.service";
export * from "./lib/core/services/session-restore.service";
export * from "./lib/core/store/auth.store";
export * from "./lib/core/ui/primeng-es";

// Escáner de códigos compartido (opcional para los productos).
export * from "./lib/core/barcode/barcode-camera.service";
export * from "./lib/core/barcode/barcode-config.service";
export * from "./lib/core/barcode/barcode-dispatcher.service";
export * from "./lib/core/barcode/barcode-scanner.service";
export * from "./lib/core/barcode/barcode-tools.service";
export * from "./lib/core/barcode/barcode.types";

// Foundation: autenticación, perfil, feedback, layout y plataforma.
export * from "./lib/foundation/auth/auth.routes";
export * from "./lib/foundation/auth/guards/auth.guard";
export * from "./lib/foundation/auth/login/login.component";
export * from "./lib/foundation/auth/register/register.component";
export * from "./lib/foundation/auth/verify-email/verify-email.component";
export * from "./lib/foundation/auth/employee-login/employee-login.component";
export * from "./lib/foundation/feedback/feedback.component";
export * from "./lib/foundation/feedback/feedback.routes";
export * from "./lib/foundation/legal/legal.service";
export * from "./lib/foundation/legal/legal.routes";
export * from "./lib/foundation/legal/legal-document.component";
export * from "./lib/foundation/legal/legal-consent-card.component";
export * from "./lib/foundation/layout/application-shell.component";
export * from "./lib/foundation/platform/platform.guard";
export * from "./lib/foundation/platform/platform.routes";
export * from "./lib/foundation/platform/platform.service";
export * from "./lib/foundation/platform/shell/superadmin-shell.component";
export * from "./lib/foundation/platform/dashboard/superadmin-dashboard.component";
export * from "./lib/foundation/platform/users/superadmin-users.component";
export * from "./lib/foundation/platform/user-detail/superadmin-user-detail.component";
export * from "./lib/foundation/platform/employees/superadmin-employees.component";
export * from "./lib/foundation/platform/companies/superadmin-companies.component";
export * from "./lib/foundation/platform/company-detail/superadmin-company-detail.component";
export * from "./lib/foundation/platform/payments/superadmin-payments.component";
export * from "./lib/foundation/platform/reports/feedback-inbox.component";
export * from "./lib/foundation/platform/security/security.service";
export * from "./lib/foundation/platform/security/superadmin-security.component";
export * from "./lib/foundation/platform/security/summary/security-summary.component";
export * from "./lib/foundation/platform/security/audit/security-audit.component";
export * from "./lib/foundation/platform/security/countries/security-countries.component";
export * from "./lib/foundation/platform/security/blocked-emails/security-blocked-emails.component";
export * from "./lib/foundation/platform/security/blocked-ips/security-blocked-ips.component";
export * from "./lib/foundation/platform/security/exceptions/security-exceptions.component";
export * from "./lib/foundation/push/push.service";
export * from "./lib/foundation/push/push-client.service";
export * from "./lib/foundation/push/push-session.service";
export * from "./lib/foundation/push/push-inbox.service";
export * from "./lib/foundation/push/push-activation-banner/push-activation-banner.component";
export * from "./lib/foundation/push/push-notification-detail-dialog/push-notification-detail-dialog.component";
export * from "./lib/foundation/push/push-notifications-bell/push-notifications-bell.component";
export * from "./lib/foundation/push/push-notifications-card/push-notifications-card.component";
export * from "./lib/foundation/profile/profile.component";
export * from "./lib/foundation/profile/profile.routes";
export * from "./lib/foundation/profile/components/business-profile-section/business-profile-section.component";

// Componentes y utilidades compartidas.
export * from "./lib/shared/barcode/barcode-camera-bar/barcode-camera-bar.component";
export * from "./lib/shared/barcode/barcode-config-dialog/barcode-config-dialog.component";
export * from "./lib/shared/barcode/barcode-discovery-banner/barcode-discovery-banner.component";
export * from "./lib/shared/barcode/barcode-overlays/barcode-overlays.component";
export * from "./lib/shared/barcode/barcode-scan-tools/barcode-scan-tools.component";
export * from "./lib/shared/barcode/barcode-status/barcode-status.component";
export * from "./lib/shared/barcode/scan-request";
export * from "./lib/shared/components/backend-status-tag/backend-status-tag.component";
export * from "./lib/shared/components/cancel-order-dialog/cancel-order-dialog.component";
export * from "./lib/shared/components/confirm-dialog/confirm-dialog.component";
export * from "./lib/shared/components/content-loader/content-loader.component";
export * from "./lib/shared/components/loading-bar/loading-bar.component";
export * from "./lib/shared/components/pagination/pagination.component";
export * from "./lib/shared/components/plan-limit-banner/plan-limit-banner.component";
export * from "./lib/shared/components/toast/toast.component";
export * from "./lib/shared/utils/currency.util";
export * from "./lib/shared/utils/time.util";
export * from "./lib/shared/cancel-reasons";
export * from "./lib/shared/security/turnstile/turnstile-widget.component";
export * from "./lib/shared/forms/country-select/country-list";
export * from "./lib/shared/forms/country-select/country-detection";
export * from "./lib/shared/forms/country-select/country-select.component";

// Directorio transversal: customers, suppliers y contacts.
export * from "./lib/foundation/contacts/contacts.service";
export * from "./lib/foundation/contacts/contacts-page.component";
export * from "./lib/foundation/contacts/contacts-overview-page.component";
export * from "./lib/foundation/contacts/contacts.routes";
export * from "./lib/foundation/customers/customers-page.component";
export * from "./lib/foundation/suppliers/suppliers-page.component";

// Retiros de caja transversales.
export * from "./lib/foundation/cash-withdrawals/cash-withdrawals.service";
export * from "./lib/foundation/cash-withdrawals/cash-withdrawals-page.component";
export * from "./lib/foundation/cash-withdrawals/cash-withdrawals.routes";
