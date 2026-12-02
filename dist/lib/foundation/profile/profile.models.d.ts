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
}
export type UserProfileResponse = Omit<UserProfile, "security"> & {
    security?: Partial<UserProfileSecurity> | null;
};
