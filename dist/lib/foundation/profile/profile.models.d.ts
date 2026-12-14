export interface UserProfileSecurity {
    loginAttempts: number;
    lastLockedAt: string | null;
    lockedUntil: string | null;
    lastLoginAt: string | null;
}
export interface UserProfile {
    id: number;
    fullName: string;
    email: string;
    roles: string[];
    security: UserProfileSecurity;
    createdAt: string;
    updatedAt: string;
    companyName?: string;
    businessType?: "retail" | "restaurant";
    logoUrl?: string;
    whatsapp?: string;
    phone?: string;
    documentType?: string;
    documentNumber?: string;
    nitVerificationDigit?: string;
    fiscalAddress?: string;
    fiscalCity?: string;
    fiscalDepartment?: string;
    taxRegime?: string;
    invoiceResolutionNumber?: string;
    invoiceResolutionDate?: string;
    invoicePrefix?: string;
    invoiceRangeFrom?: string;
    invoiceRangeTo?: string;
    invoiceResolutionValidFrom?: string;
    invoiceResolutionValidUntil?: string;
}
export type UserProfileResponse = Omit<UserProfile, "security"> & {
    security?: Partial<UserProfileSecurity> | null;
};
