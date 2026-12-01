import { CountryAction, RegistrationDecision, ReviewStatus } from "./security.service";
export declare const DECISION_LABELS: Record<RegistrationDecision, string>;
export declare const REVIEW_LABELS: Record<ReviewStatus, string>;
export declare const COUNTRY_ACTION_LABELS: Record<CountryAction, string>;
export declare const SIGNAL_LABELS: Record<string, string>;
export declare const ADMIN_ACTION_LABELS: Record<string, string>;
export declare const REASON_LABELS: Record<string, string>;
export declare const BLOCK_REASONS: {
    value: string;
    label: string;
}[];
export declare function reasonLabel(code: string): string;
export declare function signalLabel(code: string): string;
export declare function adminActionLabel(action: string): string;
