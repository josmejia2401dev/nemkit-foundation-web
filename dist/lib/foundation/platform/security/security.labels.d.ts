import { RegistrationDecision } from "./security.service";
export declare const DECISION_LABELS: Record<RegistrationDecision, string>;
export declare const REASON_LABELS: Record<string, string>;
export declare const BLOCK_REASONS: {
    value: string;
    label: string;
}[];
export declare function reasonLabel(code: string): string;
