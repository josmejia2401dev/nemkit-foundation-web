import { Location } from '@angular/common';
import * as i0 from '@angular/core';
import { inject, signal, ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import * as i1 from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import * as i2 from 'primeng/button';
import { ButtonModule } from 'primeng/button';
import * as i3 from 'primeng/inputtext';
import { InputTextModule } from 'primeng/inputtext';
import * as i4 from 'primeng/password';
import { PasswordModule } from 'primeng/password';
import * as i5 from 'primeng/message';
import { MessageModule } from 'primeng/message';
import { ApiService, SILENT_AUTH_CONTEXT, FOUNDATION_CONFIG, PASSWORD_MIN_LENGTH, passwordStrength, validatePassword, TurnstileWidgetComponent } from './nemkit-foundation-web.mjs';

function ResetPasswordComponent_Conditional_49_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "p-message", 22);
    i0.ɵɵelementStart(1, "p", 23)(2, "a", 24);
    i0.ɵɵtext(3, "Iniciar sesi\u00F3n ");
    i0.ɵɵelement(4, "i", 25);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", ctx_r0.loginPath);
} }
function ResetPasswordComponent_Conditional_50_Conditional_2_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "p-message", 27);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("text", ctx_r0.error());
} }
function ResetPasswordComponent_Conditional_50_Conditional_35_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-turnstile", 45);
    i0.ɵɵlistener("tokenChange", function ResetPasswordComponent_Conditional_50_Conditional_35_Template_app_turnstile_tokenChange_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.turnstileToken.set($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("siteKey", ctx_r0.security.turnstileSiteKey)("action", ctx_r0.security.turnstileAction || "register");
} }
function ResetPasswordComponent_Conditional_50_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "p", 26);
    i0.ɵɵtext(1, " Si el c\u00F3digo no lleg\u00F3 con el enlace, p\u00E9galo aqu\u00ED y define la nueva contrase\u00F1a. ");
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(2, ResetPasswordComponent_Conditional_50_Conditional_2_Template, 1, 1, "p-message", 27);
    i0.ɵɵelementStart(3, "form", 28);
    i0.ɵɵlistener("ngSubmit", function ResetPasswordComponent_Conditional_50_Template_form_ngSubmit_3_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.submit()); });
    i0.ɵɵelementStart(4, "label", 29);
    i0.ɵɵtext(5, "C\u00F3digo del correo ");
    i0.ɵɵelementStart(6, "b");
    i0.ɵɵtext(7, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(8, "span", 30);
    i0.ɵɵelement(9, "i", 31);
    i0.ɵɵelementStart(10, "input", 32);
    i0.ɵɵtwoWayListener("ngModelChange", function ResetPasswordComponent_Conditional_50_Template_input_ngModelChange_10_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.token, $event) || (ctx_r0.token = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(11, "label", 33);
    i0.ɵɵtext(12, "Nueva contrase\u00F1a ");
    i0.ɵɵelementStart(13, "b");
    i0.ɵɵtext(14, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(15, "p-password", 34);
    i0.ɵɵtwoWayListener("ngModelChange", function ResetPasswordComponent_Conditional_50_Template_p_password_ngModelChange_15_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.newPassword, $event) || (ctx_r0.newPassword = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(16, "div", 35)(17, "div", 36);
    i0.ɵɵelement(18, "span");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(19, "span", 37);
    i0.ɵɵtext(20);
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(21, "p", 38);
    i0.ɵɵtext(22, " M\u00EDnimo 10 caracteres, con al menos una letra y un n\u00FAmero. ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(23, "ul", 39)(24, "li");
    i0.ɵɵelement(25, "i", 40);
    i0.ɵɵtext(26, " Al menos 10 caracteres ");
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(27, "li");
    i0.ɵɵelement(28, "i", 40);
    i0.ɵɵtext(29, " Al menos una letra y un n\u00FAmero ");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(30, "label", 41);
    i0.ɵɵtext(31, "Repite la contrase\u00F1a ");
    i0.ɵɵelementStart(32, "b");
    i0.ɵɵtext(33, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(34, "p-password", 42);
    i0.ɵɵtwoWayListener("ngModelChange", function ResetPasswordComponent_Conditional_50_Template_p_password_ngModelChange_34_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.confirmPassword, $event) || (ctx_r0.confirmPassword = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd();
    i0.ɵɵconditionalCreate(35, ResetPasswordComponent_Conditional_50_Conditional_35_Template, 1, 2, "app-turnstile", 43);
    i0.ɵɵelement(36, "p-button", 44);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(37, "p", 23);
    i0.ɵɵtext(38, " \u00BFEl enlace venci\u00F3? ");
    i0.ɵɵelementStart(39, "a", 24);
    i0.ɵɵtext(40, "Solicita otro ");
    i0.ɵɵelement(41, "i", 25);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵconditional(ctx_r0.error() ? 2 : -1);
    i0.ɵɵadvance(8);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.token);
    i0.ɵɵadvance(5);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.newPassword);
    i0.ɵɵproperty("toggleMask", true)("feedback", false)("maxLength", 128);
    i0.ɵɵadvance(2);
    i0.ɵɵclassProp("password-strength--weak", ctx_r0.strength().score === 1)("password-strength--medium", ctx_r0.strength().score === 2)("password-strength--strong", ctx_r0.strength().score === 3);
    i0.ɵɵadvance(3);
    i0.ɵɵtextInterpolate(ctx_r0.strength().label);
    i0.ɵɵadvance(4);
    i0.ɵɵclassProp("password-rule-ok", ctx_r0.newPassword.length >= ctx_r0.passwordMinLength);
    i0.ɵɵadvance(3);
    i0.ɵɵclassProp("password-rule-ok", ctx_r0.hasLetterAndNumber());
    i0.ɵɵadvance(7);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.confirmPassword);
    i0.ɵɵproperty("toggleMask", true)("feedback", false)("maxLength", 128);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.security.turnstileSiteKey ? 35 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("loading", ctx_r0.loading())("disabled", ctx_r0.loading());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("routerLink", ctx_r0.forgotPath);
} }
/**
 * Cambio de contraseña con el token del correo. Acepta el token por
 * `?token=…` (enlace) o escrito a mano (correo sin enlace configurado).
 * El modo empresa/empleado sale de la ruta y define el endpoint.
 */
class ResetPasswordComponent {
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    route = inject(ActivatedRoute);
    location = inject(Location);
    config = inject(FOUNDATION_CONFIG);
    product = this.config.product;
    security = this.config.security;
    turnstile;
    employeeMode = this.route.snapshot.routeConfig?.path?.startsWith("employee/") ?? false;
    loginPath = this.employeeMode ? "/employee/login" : "/login";
    forgotPath = this.employeeMode
        ? "/employee/forgot-password"
        : "/forgot-password";
    passwordMinLength = PASSWORD_MIN_LENGTH;
    token = this.consumeTokenFromUrl();
    newPassword = "";
    confirmPassword = "";
    turnstileToken = signal("", ...(ngDevMode ? [{ debugName: "turnstileToken" }] : /* istanbul ignore next */ []));
    done = signal(false, ...(ngDevMode ? [{ debugName: "done" }] : /* istanbul ignore next */ []));
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    get captchaRequired() {
        return Boolean(this.security?.turnstileSiteKey);
    }
    strength() {
        return passwordStrength(this.newPassword);
    }
    hasLetterAndNumber() {
        return /[A-Za-zÀ-ÿ]/.test(this.newPassword) && /\d/.test(this.newPassword);
    }
    async submit() {
        this.error.set(null);
        if (!this.token.trim()) {
            this.error.set("Abre el enlace del correo o pega el código que recibiste.");
            return;
        }
        const policyError = validatePassword(this.newPassword);
        if (policyError) {
            this.error.set(policyError);
            return;
        }
        if (this.newPassword !== this.confirmPassword) {
            this.error.set("Las contraseñas no coinciden.");
            return;
        }
        this.loading.set(true);
        const turnstileToken = await this.resolveTurnstileToken();
        if (this.captchaRequired && !turnstileToken) {
            this.loading.set(false);
            this.error.set("No pudimos completar la verificación de seguridad. Inténtalo de nuevo.");
            return;
        }
        const endpoint = this.employeeMode
            ? "/foundation/auth/employees/reset-password"
            : "/foundation/auth/users/reset-password";
        this.api
            .post(endpoint, {
            token: this.token.trim(),
            newPassword: this.newPassword,
            ...(turnstileToken ? { turnstileToken } : {}),
        }, this.silent)
            .subscribe({
            next: () => {
                this.loading.set(false);
                this.done.set(true);
            },
            error: (err) => {
                this.loading.set(false);
                this.turnstile?.reset();
                this.turnstileToken.set("");
                const code = err?.error?.code;
                if (code === "CAPTCHA_REQUIRED" || code === "CAPTCHA_FAILED") {
                    this.error.set("No pudimos verificar que eres humano. Completa el captcha e inténtalo de nuevo.");
                    return;
                }
                if (code === "TOO_MANY_REQUESTS" || err?.status === 429) {
                    this.error.set("Demasiadas solicitudes. Espera unos minutos e inténtalo de nuevo.");
                    return;
                }
                const invalid = err?.status === 400;
                this.error.set(invalid
                    ? "El enlace venció o no es válido. Solicita uno nuevo."
                    : err?.error?.message ?? "No pudimos cambiar la contraseña. Inténtalo de nuevo.");
            },
        });
    }
    /** Ejecuta el reto de Turnstile solo cuando el usuario envía el formulario. */
    async resolveTurnstileToken() {
        if (!this.captchaRequired)
            return "";
        const current = this.turnstileToken();
        if (current)
            return current;
        try {
            const token = (await this.turnstile?.execute()) ?? "";
            this.turnstileToken.set(token);
            return token;
        }
        catch {
            return "";
        }
    }
    /**
     * Extrae `?token=` y lo elimina de la URL (historial/referrer) conservando
     * el resto de query params. El usuario aún puede pegar el código a mano.
     */
    consumeTokenFromUrl() {
        const token = this.route.snapshot.queryParamMap.get("token") ?? "";
        if (!token)
            return "";
        const current = this.location.path();
        const queryIndex = current.indexOf("?");
        const path = queryIndex >= 0 ? current.slice(0, queryIndex) : current;
        const query = queryIndex >= 0 ? current.slice(queryIndex + 1) : "";
        const params = new URLSearchParams(query);
        params.delete("token");
        const nextQuery = params.toString();
        this.location.replaceState(nextQuery ? `${path}?${nextQuery}` : path);
        return token;
    }
    static ɵfac = function ResetPasswordComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ResetPasswordComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ResetPasswordComponent, selectors: [["app-reset-password"]], viewQuery: function ResetPasswordComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(TurnstileWidgetComponent, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.turnstile = _t.first);
        } }, decls: 53, vars: 8, consts: [[1, "auth-page"], [1, "auth-art"], [1, "brand", "brand--light", 3, "routerLink"], [1, "brand-mark"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "brand-copy"], [1, "auth-art-copy"], [1, "art-kicker"], [1, "pi", "pi-lock"], [1, "art-orbit", "orbit-one"], [1, "art-orbit", "orbit-two"], [1, "art-card", "art-card--one"], [1, "art-card-icon"], [1, "pi", "pi-shield"], [1, "pi", "pi-check-circle", "art-check"], [1, "art-footer"], [1, "auth-form-side"], [1, "auth-mobile-brand"], [1, "brand", 3, "routerLink"], [1, "auth-form-wrap"], [1, "auth-overline"], [1, "auth-legal"], ["severity", "success", "text", "Contrase\u00F1a actualizada. Ya puedes iniciar sesi\u00F3n con la nueva.", "aria-live", "polite", 1, "auth-message"], [1, "auth-switch"], [3, "routerLink"], [1, "pi", "pi-arrow-up-right"], [1, "auth-lead"], ["severity", "error", "aria-live", "polite", 1, "auth-message", 3, "text"], [1, "auth-form", 3, "ngSubmit"], ["for", "token", 1, "field-label"], [1, "input-wrap"], [1, "pi", "pi-key"], ["id", "token", "pInputText", "", "name", "token", "placeholder", "Pega el c\u00F3digo del correo", "autocomplete", "off", "maxlength", "512", "required", "", 3, "ngModelChange", "ngModel"], ["for", "newPassword", 1, "field-label"], ["inputId", "newPassword", "name", "newPassword", "placeholder", "M\u00EDnimo 10 caracteres", "autocomplete", "new-password", "styleClass", "auth-password", "inputStyleClass", "auth-password-input", "required", "", 3, "ngModelChange", "ngModel", "toggleMask", "feedback", "maxLength"], ["aria-live", "polite", 1, "password-strength"], [1, "password-strength-meter"], [1, "password-strength-label"], [1, "password-hint"], [1, "password-rule-list"], ["aria-hidden", "true", 1, "pi", "pi-check"], ["for", "confirmPassword", 1, "field-label"], ["inputId", "confirmPassword", "name", "confirmPassword", "placeholder", "Repite la contrase\u00F1a", "autocomplete", "new-password", "styleClass", "auth-password", "inputStyleClass", "auth-password-input", "required", "", 3, "ngModelChange", "ngModel", "toggleMask", "feedback", "maxLength"], ["execution", "execute", 1, "auth-captcha", 3, "siteKey", "action"], ["type", "submit", "label", "Guardar contrase\u00F1a", "icon", "pi pi-check", "iconPos", "right", "styleClass", "auth-submit", 3, "loading", "disabled"], ["execution", "execute", 1, "auth-captcha", 3, "tokenChange", "siteKey", "action"]], template: function ResetPasswordComponent_Template(rf, ctx) { if (rf & 1) {
            i0.ɵɵelementStart(0, "main", 0)(1, "div", 1)(2, "a", 2)(3, "span", 3);
            i0.ɵɵelement(4, "img", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(5, "span", 5)(6, "strong");
            i0.ɵɵtext(7, "nemkit");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(8, "small");
            i0.ɵɵtext(9);
            i0.ɵɵelementEnd()()();
            i0.ɵɵelementStart(10, "div", 6)(11, "span", 7);
            i0.ɵɵelement(12, "i", 8);
            i0.ɵɵtext(13, " NUEVA CONTRASE\u00D1A");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "h1");
            i0.ɵɵtext(15, "Entra de nuevo.");
            i0.ɵɵelement(16, "br");
            i0.ɵɵelementStart(17, "em");
            i0.ɵɵtext(18, "Con otra llave.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "p");
            i0.ɵɵtext(20, " Crea una contrase\u00F1a de al menos 10 caracteres. Al guardarla cerraremos las sesiones abiertas de esta cuenta por seguridad. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(21, "div", 9)(22, "div", 10);
            i0.ɵɵelementStart(23, "div", 11)(24, "span", 12);
            i0.ɵɵelement(25, "i", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "span")(27, "small");
            i0.ɵɵtext(28, "SEGURIDAD");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "strong");
            i0.ɵɵtext(30, "Un solo uso");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(31, "i", 14);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "span", 15);
            i0.ɵɵtext(33, "EL ENLACE VENCE EN 30 MINUTOS.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(34, "section", 16)(35, "div", 17)(36, "a", 18)(37, "span", 3);
            i0.ɵɵelement(38, "img", 4);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(39, "span", 5)(40, "strong");
            i0.ɵɵtext(41, "nemkit");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(42, "small");
            i0.ɵɵtext(43);
            i0.ɵɵelementEnd()()()();
            i0.ɵɵelementStart(44, "div", 19)(45, "span", 20);
            i0.ɵɵtext(46);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(47, "h2");
            i0.ɵɵtext(48, "Crea tu nueva contrase\u00F1a");
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(49, ResetPasswordComponent_Conditional_49_Template, 5, 1)(50, ResetPasswordComponent_Conditional_50_Template, 42, 25);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(51, "span", 21);
            i0.ɵɵtext(52, " Al guardar, las sesiones abiertas de la cuenta se cierran. ");
            i0.ɵɵelementEnd()()();
        } if (rf & 2) {
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("routerLink", ctx.loginPath);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("src", ctx.product.brandMark, i0.ɵɵsanitizeUrl);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.product.brandLabel);
            i0.ɵɵadvance(27);
            i0.ɵɵproperty("routerLink", ctx.loginPath);
            i0.ɵɵadvance(2);
            i0.ɵɵproperty("src", ctx.product.brandMark, i0.ɵɵsanitizeUrl);
            i0.ɵɵadvance(5);
            i0.ɵɵtextInterpolate(ctx.product.brandLabel);
            i0.ɵɵadvance(3);
            i0.ɵɵtextInterpolate1(" ", ctx.employeeMode ? "ACCESO DEL EQUIPO" : "RECUPERACI\u00D3N DE CONTRASE\u00D1A", " ");
            i0.ɵɵadvance(3);
            i0.ɵɵconditional(ctx.done() ? 49 : 50);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MaxLengthValidator, i1.NgModel, i1.NgForm, ButtonModule, i2.Button, InputTextModule, i3.InputText, PasswordModule, i4.Password, MessageModule, i5.Message, RouterLink,
            TurnstileWidgetComponent], encapsulation: 2, changeDetection: 0 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ResetPasswordComponent, [{
        type: Component,
        args: [{ selector: "app-reset-password", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                    FormsModule,
                    ButtonModule,
                    InputTextModule,
                    PasswordModule,
                    MessageModule,
                    RouterLink,
                    TurnstileWidgetComponent,
                ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a [routerLink]=\"loginPath\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-lock\"></i> NUEVA CONTRASE\u00D1A</span>\n      <h1>Entra de nuevo.<br /><em>Con otra llave.</em></h1>\n      <p>\n        Crea una contrase\u00F1a de al menos 10 caracteres. Al guardarla cerraremos\n        las sesiones abiertas de esta cuenta por seguridad.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span><small>SEGURIDAD</small><strong>Un solo uso</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">EL ENLACE VENCE EN 30 MINUTOS.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a [routerLink]=\"loginPath\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">\n        {{ employeeMode ? \"ACCESO DEL EQUIPO\" : \"RECUPERACI\u00D3N DE CONTRASE\u00D1A\" }}\n      </span>\n      <h2>Crea tu nueva contrase\u00F1a</h2>\n\n      @if (done()) {\n        <p-message\n          severity=\"success\"\n          text=\"Contrase\u00F1a actualizada. Ya puedes iniciar sesi\u00F3n con la nueva.\"\n          class=\"auth-message\"\n          aria-live=\"polite\"\n        />\n        <p class=\"auth-switch\">\n          <a [routerLink]=\"loginPath\"\n            >Iniciar sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      } @else {\n        <p class=\"auth-lead\">\n          Si el c\u00F3digo no lleg\u00F3 con el enlace, p\u00E9galo aqu\u00ED y define la nueva\n          contrase\u00F1a.\n        </p>\n        @if (error()) {\n          <p-message\n            severity=\"error\"\n            [text]=\"error()!\"\n            class=\"auth-message\"\n            aria-live=\"polite\"\n          />\n        }\n        <form (ngSubmit)=\"submit()\" class=\"auth-form\">\n          <label class=\"field-label\" for=\"token\">C\u00F3digo del correo <b>*</b></label>\n          <span class=\"input-wrap\"\n            ><i class=\"pi pi-key\"></i\n            ><input\n              id=\"token\"\n              pInputText\n              [(ngModel)]=\"token\"\n              name=\"token\"\n              placeholder=\"Pega el c\u00F3digo del correo\"\n              autocomplete=\"off\"\n              maxlength=\"512\"\n              required\n          /></span>\n          <label class=\"field-label\" for=\"newPassword\">Nueva contrase\u00F1a <b>*</b></label>\n          <p-password\n            inputId=\"newPassword\"\n            [(ngModel)]=\"newPassword\"\n            name=\"newPassword\"\n            placeholder=\"M\u00EDnimo 10 caracteres\"\n            autocomplete=\"new-password\"\n            [toggleMask]=\"true\"\n            [feedback]=\"false\"\n            [maxLength]=\"128\"\n            styleClass=\"auth-password\"\n            inputStyleClass=\"auth-password-input\"\n            required\n          />\n          <div class=\"password-strength\" aria-live=\"polite\">\n            <div\n              class=\"password-strength-meter\"\n              [class.password-strength--weak]=\"strength().score === 1\"\n              [class.password-strength--medium]=\"strength().score === 2\"\n              [class.password-strength--strong]=\"strength().score === 3\"\n            ><span></span></div>\n            <span class=\"password-strength-label\">{{ strength().label }}</span>\n          </div>\n          <p class=\"password-hint\">\n            M\u00EDnimo 10 caracteres, con al menos una letra y un n\u00FAmero.\n          </p>\n          <ul class=\"password-rule-list\">\n            <li [class.password-rule-ok]=\"newPassword.length >= passwordMinLength\">\n              <i class=\"pi pi-check\" aria-hidden=\"true\"></i>\n              Al menos 10 caracteres\n            </li>\n            <li [class.password-rule-ok]=\"hasLetterAndNumber()\">\n              <i class=\"pi pi-check\" aria-hidden=\"true\"></i>\n              Al menos una letra y un n\u00FAmero\n            </li>\n          </ul>\n          <label class=\"field-label\" for=\"confirmPassword\">Repite la contrase\u00F1a <b>*</b></label>\n          <p-password\n            inputId=\"confirmPassword\"\n            [(ngModel)]=\"confirmPassword\"\n            name=\"confirmPassword\"\n            placeholder=\"Repite la contrase\u00F1a\"\n            autocomplete=\"new-password\"\n            [toggleMask]=\"true\"\n            [feedback]=\"false\"\n            [maxLength]=\"128\"\n            styleClass=\"auth-password\"\n            inputStyleClass=\"auth-password-input\"\n            required\n          />\n          @if (security.turnstileSiteKey) {\n            <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n                 entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n            <app-turnstile\n              class=\"auth-captcha\"\n              execution=\"execute\"\n              [siteKey]=\"security.turnstileSiteKey\"\n              [action]=\"security.turnstileAction || 'register'\"\n              (tokenChange)=\"turnstileToken.set($event)\"\n            />\n          }\n          <p-button\n            type=\"submit\"\n            label=\"Guardar contrase\u00F1a\"\n            icon=\"pi pi-check\"\n            iconPos=\"right\"\n            [loading]=\"loading()\"\n            [disabled]=\"loading()\"\n            styleClass=\"auth-submit\"\n          />\n        </form>\n        <p class=\"auth-switch\">\n          \u00BFEl enlace venci\u00F3?\n          <a [routerLink]=\"forgotPath\"\n            >Solicita otro <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      }\n    </div>\n\n    <span class=\"auth-legal\">\n      Al guardar, las sesiones abiertas de la cuenta se cierran.\n    </span>\n  </section>\n</main>\n" }]
    }], null, { turnstile: [{
            type: ViewChild,
            args: [TurnstileWidgetComponent]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ResetPasswordComponent, { className: "ResetPasswordComponent", filePath: "lib/foundation/auth/reset-password/reset-password.component.ts", lineNumber: 40 }); })();

export { ResetPasswordComponent };
//# sourceMappingURL=nemkit-foundation-web-reset-password.component-C7Tt991s.mjs.map
