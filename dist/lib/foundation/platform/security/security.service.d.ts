import { Observable } from "rxjs";
import { ApiResponse, PaginatedResponse } from "../../../core/services/api.service";
import * as i0 from "@angular/core";
export type BlockedEmailKind = "email" | "domain";
export type BlockedIpKind = "ip" | "cidr";
export type BlockStatus = "active" | "inactive";
export type RegistrationDecision = "allowed" | "rejected";
export interface SecuritySummary {
    today: {
        total: number;
        allowed: number;
        rejected: number;
    };
    topReasons: Array<{
        code: string;
        count: number;
    }>;
    recent: SecurityAudit[];
    blockedEmails: {
        active: number;
        total: number;
    };
    blockedIps: {
        active: number;
        total: number;
    };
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
export declare class PlatformSecurityService {
    private api;
    summary(): Observable<ApiResponse<SecuritySummary>>;
    listRegistrations(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityAudit>>;
    getRegistration(id: number): Observable<ApiResponse<SecurityAudit>>;
    listBlockedEmails(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedEmail>>;
    createBlockedEmail(body: BlockedEntryInput): Observable<ApiResponse<BlockedEmail>>;
    updateBlockedEmail(id: number, body: Partial<BlockedEntryInput>): Observable<ApiResponse<BlockedEmail>>;
    deleteBlockedEmail(id: number): Observable<ApiResponse<BlockedEmail>>;
    listBlockedIps(params?: Record<string, unknown>): Observable<PaginatedResponse<BlockedIp>>;
    createBlockedIp(body: BlockedEntryInput): Observable<ApiResponse<BlockedIp>>;
    updateBlockedIp(id: number, body: Partial<BlockedEntryInput>): Observable<ApiResponse<BlockedIp>>;
    deleteBlockedIp(id: number): Observable<ApiResponse<BlockedIp>>;
    static ɵfac: i0.ɵɵFactoryDeclaration<PlatformSecurityService, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<PlatformSecurityService>;
}
