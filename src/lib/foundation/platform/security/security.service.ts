import { Injectable, inject } from "@angular/core";
import { Observable } from "rxjs";
import { ApiService, ApiResponse, PaginatedResponse } from "../../../core/services/api.service";

export type BlockedEmailKind = "email" | "domain";
export type BlockedIpKind = "ip" | "cidr";
export type BlockStatus = "active" | "inactive";
export type RegistrationDecision = "allowed" | "rejected";

export interface SecuritySummary {
  today: { total: number; allowed: number; rejected: number };
  topReasons: Array<{ code: string; count: number }>;
  recent: SecurityAudit[];
  blockedEmails: { active: number; total: number };
  blockedIps: { active: number; total: number };
}

export interface SecurityAudit {
  id: number;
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
  createdAt: string;
}

export interface BlockedEmail {
  id: number;
  value: string;
  kind: BlockedEmailKind;
  reason: string;
  source: string;
  status: BlockStatus;
  expiresAt: string | null;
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
  expiresAt: string | null;
  notes: string;
  createdAt?: string;
}

export interface BlockedEntryInput {
  value: string;
  kind: string;
  reason?: string;
  status?: BlockStatus;
  expiresAt?: string | null;
  notes?: string;
  country?: string | null;
}

/** Cliente del panel de seguridad de registro (solo super admin). */
@Injectable({ providedIn: "root" })
export class PlatformSecurityService {
  private api = inject(ApiService);

  summary(): Observable<ApiResponse<SecuritySummary>> {
    return this.api.get<SecuritySummary>("/foundation/sys/security/summary");
  }

  listRegistrations(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityAudit>> {
    return this.api.get<SecurityAudit[]>("/foundation/sys/security/registrations", params) as unknown as Observable<PaginatedResponse<SecurityAudit>>;
  }

  getRegistration(id: number): Observable<ApiResponse<SecurityAudit>> {
    return this.api.get<SecurityAudit>(`/foundation/sys/security/registrations/${id}`);
  }

  listBlockedEmails(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedEmail>> {
    return this.api.get<BlockedEmail[]>("/foundation/sys/security/blocked-emails", params) as unknown as Observable<PaginatedResponse<BlockedEmail>>;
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

  listBlockedIps(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedIp>> {
    return this.api.get<BlockedIp[]>("/foundation/sys/security/blocked-ips", params) as unknown as Observable<PaginatedResponse<BlockedIp>>;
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
