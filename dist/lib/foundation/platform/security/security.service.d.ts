import { Observable } from "rxjs";
import { ApiResponse, PaginatedResponse } from "../../../core/services/api.service";
import * as i0 from "@angular/core";
export type BlockedEmailKind = "email" | "domain";
export type BlockedIpKind = "ip" | "cidr";
export type BlockStatus = "active" | "inactive";
export type RegistrationDecision = "allowed" | "rejected" | "blocked";
export type ReviewStatus = "pending" | "reviewed" | "dismissed";
export type CountryAction = "allow" | "block";
export type ExceptionKind = "email" | "domain" | "ip" | "cidr";
export type GeoMode = "allowlist" | "blocklist";
export type GeoUnknownAction = "allow" | "reject";
export interface SecuritySummary {
    today: {
        total: number;
        allowed: number;
        rejected: number;
        suspicious: number;
    };
    pendingReview: number;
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
    countries: {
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
    reviewStatus: ReviewStatus;
    reviewedBy: number | null;
    reviewedAt: string | null;
    reviewNotes: string;
    signals: string[];
    blocked: boolean;
    blockedAt: string | null;
    blockedBy: number | null;
    blockNotes: string;
    blockRefs: Array<{
        kind: "email" | "domain" | "ip" | "cidr";
        blockId: number;
        value: string;
    }>;
    previousDecision: RegistrationDecision | null;
    previousReasonCode: string | null;
    createdAt: string;
}
export interface AttemptStats {
    total: number;
    byReason: Array<{
        value: string | null;
        count: number;
    }>;
    byCountry: Array<{
        value: string | null;
        count: number;
    }>;
    bySignal: Array<{
        value: string | null;
        count: number;
    }>;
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
export interface CountryRule {
    id: number;
    code: string;
    name: string;
    action: CountryAction;
    status: BlockStatus;
    expiresAt: string | null;
    notes: string;
    source: string;
    createdAt?: string;
}
export interface CountryCatalogItem {
    code: string;
    name: string;
    configured: boolean;
    action: CountryAction | null;
    status: BlockStatus | null;
}
export interface SecurityException {
    id: number;
    kind: ExceptionKind;
    value: string;
    status: BlockStatus;
    expiresAt: string | null;
    notes: string;
    createdAt?: string;
}
export interface ExceptionInput {
    kind: ExceptionKind;
    value: string;
    status?: BlockStatus;
    expiresAt?: string | null;
    clearExpiration?: boolean;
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
    action?: CountryAction;
    status?: BlockStatus;
    expiresAt?: string | null;
    clearExpiration?: boolean;
    notes?: string;
}
/** Vista de la configuración: valores efectivos + defaults del entorno. */
export interface SecuritySettings {
    effective: {
        enabled: boolean;
        geoEnabled: boolean;
        geoMode: GeoMode;
        geoUnknownAction: GeoUnknownAction;
        allowedCountries: string[];
        captchaRequired: boolean;
        captchaConfigured: boolean;
        rateLimit: {
            ip: number;
            email: number;
            subnet: number;
            windowMs: number;
        };
        auditRetentionDays: number;
        countryRules: Record<string, CountryAction>;
        countryRuleCount: number;
    };
    defaults: Record<string, unknown>;
    overrides: Record<string, unknown>;
    updatedAt: string | null;
    updatedBy: number | null;
}
export interface SettingsInput {
    registrationEnabled?: boolean;
    captchaRequired?: boolean;
    geoEnabled?: boolean;
    geoMode?: GeoMode;
    geoUnknownAction?: GeoUnknownAction;
    rateLimitIp?: number;
    rateLimitEmail?: number;
    rateLimitSubnet?: number;
    rateLimitWindowMs?: number;
    auditRetentionDays?: number;
}
export interface AdminLogEntry {
    id: number;
    actorId: number;
    actorEmail: string | null;
    actorName: string | null;
    action: string;
    entity: string;
    entityId: number | null;
    before: string | null;
    after: string | null;
    ip: string | null;
    userAgent: string | null;
    createdAt: string;
}
/** Cliente del panel de seguridad de registro (solo super admin). */
export declare class PlatformSecurityService {
    private api;
    private http;
    private endpoint;
    summary(): Observable<ApiResponse<SecuritySummary>>;
    getSettings(): Observable<ApiResponse<SecuritySettings>>;
    updateSettings(body: SettingsInput): Observable<ApiResponse<SecuritySettings>>;
    resetSettings(): Observable<ApiResponse<SecuritySettings>>;
    listCountries(params?: Record<string, unknown>): Observable<PaginatedResponse<CountryRule>>;
    countryCatalog(): Observable<ApiResponse<CountryCatalogItem[]>>;
    createCountries(body: CountryInput): Observable<ApiResponse<CountryBulkResult>>;
    updateCountry(id: number, body: CountryInput): Observable<ApiResponse<CountryRule>>;
    bulkCountries(ids: number[], operation: "enable" | "disable" | "allow" | "block"): Observable<ApiResponse<{
        matchedCount: number;
        modifiedCount: number;
    }>>;
    deleteCountry(id: number): Observable<ApiResponse<CountryRule>>;
    listExceptions(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityException>>;
    createException(body: ExceptionInput): Observable<ApiResponse<SecurityException>>;
    updateException(id: number, body: Partial<ExceptionInput>): Observable<ApiResponse<SecurityException>>;
    deleteException(id: number): Observable<ApiResponse<SecurityException>>;
    listRegistrations(params?: Record<string, unknown>): Observable<PaginatedResponse<SecurityAudit>>;
    registrationStats(params?: Record<string, unknown>): Observable<ApiResponse<AttemptStats>>;
    getRegistration(id: number): Observable<ApiResponse<SecurityAudit>>;
    reviewRegistration(id: number, body: {
        reviewStatus: ReviewStatus;
        reviewNotes?: string;
    }): Observable<ApiResponse<SecurityAudit>>;
    /** Bloquea el intento y vincula la decisión al bloqueo creado. */
    blockRegistration(id: number, body: AttemptBlockInput): Observable<ApiResponse<SecurityAudit>>;
    /** Desactiva los bloqueos originados por el intento y restaura su decisión. */
    unblockRegistration(id: number): Observable<ApiResponse<SecurityAudit>>;
    bulkBlockRegistrations(body: {
        ids: number[];
        includeSubnet?: boolean;
        blockEmail?: boolean;
        blockIp?: boolean;
        notes?: string;
    }): Observable<ApiResponse<BulkBlockResult>>;
    purgeRegistrations(body: {
        before: string;
        decision?: string;
        reviewStatus?: string;
    }): Observable<ApiResponse<{
        deleted: number;
        before: string;
        retentionDays: number;
    }>>;
    /** Descarga el CSV con los filtros activos. */
    exportRegistrations(params?: Record<string, unknown>): Observable<Blob>;
    listAdminLog(params?: Record<string, unknown>): Observable<PaginatedResponse<AdminLogEntry>>;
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
