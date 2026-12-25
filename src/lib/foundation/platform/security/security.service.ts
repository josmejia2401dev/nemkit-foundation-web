import { Injectable, inject } from "@angular/core";
import { HttpClient } from "@angular/common/http";
import { Observable } from "rxjs";
import { ApiService, ApiResponse, PaginatedResponse } from "../../../core/services/api.service";
import { BackendEndpointService } from "../../../core/services/backend-endpoint.service";

export type BlockedEmailKind = "email" | "domain";
export type BlockedIpKind = "ip" | "cidr";
export type BlockStatus = "active" | "inactive";
export type RegistrationDecision = "allowed" | "rejected" | "blocked";
export type ReviewStatus = "pending" | "reviewed" | "dismissed";
export type AuditEventType = "registration" | "login" | "password_reset";
export type ExceptionKind = "email" | "domain" | "ip" | "cidr";

export interface SecuritySummary {
  today: { total: number; allowed: number; rejected: number; suspicious: number; registrations: number; logins: number };
  pendingReview: number;
  topReasons: Array<{ code: string; count: number }>;
  recent: SecurityAudit[];
  blockedEmails: { active: number; total: number };
  blockedIps: { active: number; total: number };
  countries: { total: number };
}

export interface SecurityAudit {
  id: number;
  eventType: AuditEventType;
  email: string;
  emailDomain: string;
  ip: string | null;
  subnet: string | null;
  country: string | null;
  countrySource: string | null;
  userAgent: string | null;
  requestPath: string | null;
  requestId: string | null;
  captchaRequired: boolean;
  captchaSuccess: boolean;
  captchaError: string | null;
  decision: RegistrationDecision;
  reasonCode: string;
  reasonDetail: string;
  userId: number | null;
  reviewStatus: ReviewStatus;
  reviewedBy: number | null;
  reviewedAt: string | null;
  reviewNotes: string;
  signals: string[];
  blocked: boolean;
  blockedAt: string | null;
  blockedBy: number | null;
  blockNotes: string;
  blockRefs: Array<{ kind: "email" | "domain" | "ip" | "cidr"; blockId: number; value: string }>;
  previousDecision: RegistrationDecision | null;
  previousReasonCode: string | null;
  createdAt: string;
}

export interface AttemptStats {
  total: number;
  byReason: Array<{ value: string | null; count: number }>;
  byCountry: Array<{ value: string | null; count: number }>;
  bySignal: Array<{ value: string | null; count: number }>;
}

export interface BulkBlockResult {
  attempts: number;
  emails: number;
  domains: number;
  ips: number;
  skipped: number;
  blocked: number;
}

export interface AttemptBlockInput {
  scope: "email" | "domain" | "ip" | "subnet";
  reason?: string;
  notes?: string;
}

export interface BlockedEmail {
  id: number;
  value: string;
  kind: BlockedEmailKind;
  reason: string;
  source: string;
  status: BlockStatus;
  notes: string;
  createdAt?: string;
}

export interface BlockedIp {
  id: number;
  value: string;
  kind: BlockedIpKind;
  reason: string;
  source: string;
  country: string | null;
  status: BlockStatus;
  notes: string;
  createdAt?: string;
}

export interface BlockedEntryInput {
  value: string;
  kind: string;
  reason?: string;
  status?: BlockStatus;
  notes?: string;
  country?: string | null;
}

export interface CountryRule {
  id: number;
  code: string;
  name: string;
  status: BlockStatus;
  notes: string;
  source: string;
  createdAt?: string;
}

export interface CountryCatalogItem {
  code: string;
  name: string;
  configured: boolean;
  status: BlockStatus | null;
}

export interface SecurityException {
  id: number;
  kind: ExceptionKind;
  value: string;
  status: BlockStatus;
  notes: string;
  createdAt?: string;
}

export interface ExceptionInput {
  kind: ExceptionKind;
  value: string;
  status?: BlockStatus;
  notes?: string;
}

export interface CountryBulkResult {
  created: number;
  updated: number;
  countries: CountryRule[];
}

export interface CountryInput {
  code?: string;
  codes?: string[];
  status?: BlockStatus;
  notes?: string;
}

/** Cliente del panel de seguridad de registro (solo super admin). */
@Injectable({ providedIn: "root" })
export class PlatformSecurityService {
  private api = inject(ApiService);
  private http = inject(HttpClient);
  private endpoint = inject(BackendEndpointService);

  summary(): Observable<ApiResponse<SecuritySummary>> {
    return this.api.get<SecuritySummary>("/foundation/sys/security/summary");
  }

  // ── Países ─────────────────────────────────────────────────

  listCountries(params?: Record<string, unknown>): Observable<PaginatedResponse<CountryRule>> {
    return this.api.list<CountryRule>("/foundation/sys/security/countries", params);
  }

  countryCatalog(): Observable<ApiResponse<CountryCatalogItem[]>> {
    return this.api.get<CountryCatalogItem[]>("/foundation/sys/security/countries/catalog");
  }

  createCountries(body: CountryInput): Observable<ApiResponse<CountryBulkResult>> {
    return this.api.post<CountryBulkResult>("/foundation/sys/security/countries", body);
  }

  updateCountry(id: number, body: CountryInput): Observable<ApiResponse<CountryRule>> {
    return this.api.patch<CountryRule>(`/foundation/sys/security/countries/${id}`, body);
  }

  bulkCountries(ids: number[], operation: "enable" | "disable"): Observable<ApiResponse<{ matchedCount: number; modifiedCount: number }>> {
    return this.api.post<{ matchedCount: number; modifiedCount: number }>("/foundation/sys/security/countries/bulk", { ids, operation });
  }

  deleteCountry(id: number): Observable<ApiResponse<CountryRule>> {
    return this.api.delete<CountryRule>(`/foundation/sys/security/countries/${id}`);
  }

  // ── Excepciones ────────────────────────────────────────────

  listExceptions(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityException>> {
    return this.api.list<SecurityException>("/foundation/sys/security/exceptions", params);
  }

  createException(body: ExceptionInput): Observable<ApiResponse<SecurityException>> {
    return this.api.post<SecurityException>("/foundation/sys/security/exceptions", body);
  }

  updateException(id: number, body: Partial<ExceptionInput>): Observable<ApiResponse<SecurityException>> {
    return this.api.patch<SecurityException>(`/foundation/sys/security/exceptions/${id}`, body);
  }

  deleteException(id: number): Observable<ApiResponse<SecurityException>> {
    return this.api.delete<SecurityException>(`/foundation/sys/security/exceptions/${id}`);
  }

  // ── Intentos de acceso (registro y login) ──────────────────

  listRegistrations(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityAudit>> {
    return this.api.list<SecurityAudit>("/foundation/sys/security/registrations", params);
  }

  registrationStats(params?: Record<string, unknown>): Observable<ApiResponse<AttemptStats>> {
    return this.api.get<AttemptStats>("/foundation/sys/security/registrations/stats", params);
  }

  getRegistration(id: number): Observable<ApiResponse<SecurityAudit>> {
    return this.api.get<SecurityAudit>(`/foundation/sys/security/registrations/${id}`);
  }

  reviewRegistration(id: number, body: { reviewStatus: ReviewStatus; reviewNotes?: string }): Observable<ApiResponse<SecurityAudit>> {
    return this.api.patch<SecurityAudit>(`/foundation/sys/security/registrations/${id}`, body);
  }

  /** Bloquea el intento y vincula la decisión al bloqueo creado. */
  blockRegistration(id: number, body: AttemptBlockInput): Observable<ApiResponse<SecurityAudit>> {
    return this.api.post<SecurityAudit>(`/foundation/sys/security/registrations/${id}/block`, body);
  }

  /** Desactiva los bloqueos originados por el intento y restaura su decisión. */
  unblockRegistration(id: number): Observable<ApiResponse<SecurityAudit>> {
    return this.api.post<SecurityAudit>(`/foundation/sys/security/registrations/${id}/unblock`, {});
  }

  bulkBlockRegistrations(body: { ids: number[]; includeSubnet?: boolean; blockEmail?: boolean; blockIp?: boolean; notes?: string }): Observable<ApiResponse<BulkBlockResult>> {
    return this.api.post<BulkBlockResult>("/foundation/sys/security/registrations/bulk-block", body);
  }

  /** Limpieza manual: elimina los intentos seleccionados, todos o por antigüedad. */
  purgeRegistrations(body: { ids?: number[]; all?: boolean; olderThanDays?: number }): Observable<ApiResponse<{ deleted: number }>> {
    return this.api.post<{ deleted: number }>("/foundation/sys/security/registrations/purge", body);
  }

  /** Descarga el CSV con los filtros activos. */
  exportRegistrations(params?: Record<string, unknown>): Observable<Blob> {
    let query = "";
    if (params) {
      const search = new URLSearchParams();
      for (const [key, value] of Object.entries(params)) {
        if (value !== undefined && value !== null && value !== "") search.set(key, String(value));
      }
      query = search.toString() ? `?${search.toString()}` : "";
    }
    return this.http.get(`${this.endpoint.apiUrl}/foundation/sys/security/registrations/export${query}`, {
      responseType: "blob",
    });
  }

  // ── Correos y dominios ─────────────────────────────────────

  listBlockedEmails(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedEmail>> {
    return this.api.list<BlockedEmail>("/foundation/sys/security/blocked-emails", params);
  }

  createBlockedEmail(body: BlockedEntryInput): Observable<ApiResponse<BlockedEmail>> {
    return this.api.post<BlockedEmail>("/foundation/sys/security/blocked-emails", body);
  }

  updateBlockedEmail(id: number, body: Partial<BlockedEntryInput>): Observable<ApiResponse<BlockedEmail>> {
    return this.api.patch<BlockedEmail>(`/foundation/sys/security/blocked-emails/${id}`, body);
  }

  deleteBlockedEmail(id: number): Observable<ApiResponse<BlockedEmail>> {
    return this.api.delete<BlockedEmail>(`/foundation/sys/security/blocked-emails/${id}`);
  }

  // ── IPs y rangos ───────────────────────────────────────────

  listBlockedIps(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedIp>> {
    return this.api.list<BlockedIp>("/foundation/sys/security/blocked-ips", params);
  }

  createBlockedIp(body: BlockedEntryInput): Observable<ApiResponse<BlockedIp>> {
    return this.api.post<BlockedIp>("/foundation/sys/security/blocked-ips", body);
  }

  updateBlockedIp(id: number, body: Partial<BlockedEntryInput>): Observable<ApiResponse<BlockedIp>> {
    return this.api.patch<BlockedIp>(`/foundation/sys/security/blocked-ips/${id}`, body);
  }

  deleteBlockedIp(id: number): Observable<ApiResponse<BlockedIp>> {
    return this.api.delete<BlockedIp>(`/foundation/sys/security/blocked-ips/${id}`);
  }
}
