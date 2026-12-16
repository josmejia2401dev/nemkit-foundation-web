import { AuditEventType, RegistrationDecision, ReviewStatus } from "./security.service";
export declare const AUDIT_EVENT_LABELS: Record<AuditEventType, string>;
export declare const DECISION_LABELS: Record<RegistrationDecision, string>;
export declare const REVIEW_LABELS: Record<ReviewStatus, string>;
export declare const SIGNAL_LABELS: Record<string, string>;
export declare const REASON_LABELS: Record<string, string>;
export declare const BLOCK_REASONS: {
    value: string;
    label: string;
}[];
export declare function eventLabel(eventType: string | null | undefined): string;
export declare function reasonLabel(code: string, eventType?: AuditEventType | null): string;
export declare function signalLabel(code: string): string;
