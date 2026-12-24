import { Injectable, computed, signal } from "@angular/core";

const USER_KEY = "deploy_user";
const COMPANY_KEY = "deploy_company";
const SESSION_TYPE_KEY = "deploy_session_type";
const CSRF_KEY = "deploy_csrf_token";
const CSRF_COOKIE = "nk_csrf";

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

@Injectable({ providedIn: "root" })
export class AuthStore {
  private userSignal = signal<any>(this.load(USER_KEY));
  private companySignal = signal<CompanyInfo | null>(this.load(COMPANY_KEY));
  // El access token vive solo en memoria: nunca se persiste en localStorage.
  private tokenSignal = signal<string | null>(null);
  private sessionTypeSignal = signal<SessionType>(this.readSessionType());
  private storedSessionSignal = signal<boolean>(
    Boolean(this.load(USER_KEY)) && Boolean(localStorage.getItem(SESSION_TYPE_KEY)),
  );
  // Token CSRF (double-submit). No es secreto: se guarda para poder enviarlo
  // como header incluso cuando la API está en otro origen y su cookie no es
  // legible por JS. La cookie HttpOnly del refresh nunca se expone aquí.
  private csrfSignal = signal<string | null>(this.readStorage(CSRF_KEY));

  user = this.userSignal.asReadonly();
  company = this.companySignal.asReadonly();
  accessToken = this.tokenSignal.asReadonly();
  sessionType = this.sessionTypeSignal.asReadonly();
  isLoggedIn = computed(() => !!this.tokenSignal());
  /** Indica si hay usuario y tipo de sesión guardados para restaurar al recargar. */
  hasStoredSession = computed(
    () => this.storedSessionSignal() && Boolean(this.userSignal()),
  );

  setSession(
    user: any,
    access: string,
    company?: CompanyInfo | null,
    sessionType: SessionType = "company",
    csrfToken?: string | null,
  ): void {
    this.userSignal.set(user);
    this.tokenSignal.set(access);
    this.sessionTypeSignal.set(sessionType);
    this.storedSessionSignal.set(true);
    if (csrfToken) this.setCsrfToken(csrfToken);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
    localStorage.setItem(SESSION_TYPE_KEY, sessionType);
    if (company) {
      this.companySignal.set(company);
      localStorage.setItem(COMPANY_KEY, JSON.stringify(company));
    }
  }

  updateTokens(access: string): void {
    this.tokenSignal.set(access);
  }

  /** Fija o limpia el access token en memoria (bootstrap de sesión). */
  setAccessToken(access: string | null): void {
    this.tokenSignal.set(access);
  }

  /** Persiste el token CSRF emitido en el body del login/refresh. */
  setCsrfToken(token: string | null | undefined): void {
    const value = token ? String(token) : null;
    this.csrfSignal.set(value);
    if (value) localStorage.setItem(CSRF_KEY, value);
    else localStorage.removeItem(CSRF_KEY);
  }

  /**
   * Token CSRF para el header `X-CSRF-Token`. Prefiere el valor recibido en el
   * body (funciona cross-origin); si no existe, cae a la cookie legible.
   */
  csrfToken(): string {
    const stored = this.csrfSignal();
    if (stored) return stored;
    if (typeof document === "undefined") return "";
    const match = document.cookie.match(
      new RegExp(`(?:^|;\\s*)${CSRF_COOKIE}=([^;]*)`),
    );
    if (!match) return "";
    try {
      return decodeURIComponent(match[1]);
    } catch {
      return match[1];
    }
  }

  updateUser(user: any): void {
    this.userSignal.set(user);
    localStorage.setItem(USER_KEY, JSON.stringify(user));
  }

  updateCompany(company: CompanyInfo): void {
    this.companySignal.set(company);
    localStorage.setItem(COMPANY_KEY, JSON.stringify(company));
  }

  clear(): void {
    this.userSignal.set(null);
    this.companySignal.set(null);
    this.tokenSignal.set(null);
    this.sessionTypeSignal.set("company");
    this.storedSessionSignal.set(false);
    this.csrfSignal.set(null);
    localStorage.removeItem(USER_KEY);
    localStorage.removeItem(COMPANY_KEY);
    localStorage.removeItem(SESSION_TYPE_KEY);
    localStorage.removeItem(CSRF_KEY);
  }

  /** Ruta de login a la que volver según el tipo de sesión. */
  loginPath(): string {
    return this.sessionTypeSignal() === "employee" ? "/employee/login" : "/login";
  }

  isTokenExpiringSoon(thresholdMs: number): boolean {
    const token = this.tokenSignal();
    if (!token) return true;
    try {
      const payload = JSON.parse(atob(token.split(".")[1]));
      return payload.exp * 1000 - Date.now() < thresholdMs;
    } catch {
      return true;
    }
  }

  private readSessionType(): SessionType {
    try {
      const raw = localStorage.getItem(SESSION_TYPE_KEY);
      return raw === "employee" ? "employee" : "company";
    } catch {
      return "company";
    }
  }

  private readStorage(key: string): string | null {
    try {
      return localStorage.getItem(key);
    } catch {
      return null;
    }
  }

  private load(key: string): any {
    try {
      const raw = localStorage.getItem(key);
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  }
}
