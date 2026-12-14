import * as i0 from "@angular/core";
export interface CompanyInfo {
    id: number;
    name: string;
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
/** Tipo de sesión: empresa (dueño) o empleado. Define el endpoint de refresh. */
export type SessionType = "company" | "employee";
export declare class AuthStore {
    private userSignal;
    private companySignal;
    private tokenSignal;
    private refreshSignal;
    private sessionTypeSignal;
    user: import("@angular/core").Signal<any>;
    company: import("@angular/core").Signal<CompanyInfo | null>;
    accessToken: import("@angular/core").Signal<string | null>;
    refreshToken: import("@angular/core").Signal<string | null>;
    sessionType: import("@angular/core").Signal<SessionType>;
    isLoggedIn: import("@angular/core").Signal<boolean>;
    setSession(user: any, access: string, refresh: string, company?: CompanyInfo | null, sessionType?: SessionType): void;
    updateTokens(access: string, refresh: string): void;
    updateUser(user: any): void;
    updateCompany(company: CompanyInfo): void;
    clear(): void;
    /** Ruta de login a la que volver según el tipo de sesión. */
    loginPath(): string;
    isTokenExpiringSoon(thresholdMs: number): boolean;
    private load;
    static ɵfac: i0.ɵɵFactoryDeclaration<AuthStore, never>;
    static ɵprov: i0.ɵɵInjectableDeclaration<AuthStore>;
}
