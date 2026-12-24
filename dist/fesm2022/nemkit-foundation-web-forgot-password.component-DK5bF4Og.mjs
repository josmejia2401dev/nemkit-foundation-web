import * as i0 from '@angular/core';
import { inject, signal, ChangeDetectionStrategy, Component, ViewChild } from '@angular/core';
import * as i1 from '@angular/forms';
import { FormsModule } from '@angular/forms';
import { ActivatedRoute, RouterLink } from '@angular/router';
import * as i2 from 'primeng/button';
import { ButtonModule } from 'primeng/button';
import * as i3 from 'primeng/inputtext';
import { InputTextModule } from 'primeng/inputtext';
import * as i5 from 'primeng/message';
import { MessageModule } from 'primeng/message';
import { ApiService, SILENT_AUTH_CONTEXT, FOUNDATION_CONFIG, TurnstileWidgetComponent } from './nemkit-foundation-web.mjs';

function ForgotPasswordComponent_Conditional_51_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "p-message", 23);
    i0.ɵɵelementStart(1, "p", 24)(2, "a", 25);
    i0.ɵɵtext(3, "Volver a iniciar sesi\u00F3n ");
    i0.ɵɵelement(4, "i", 26);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵadvance(2);
    i0.ɵɵproperty("routerLink", ctx_r0.loginPath);
} }
function ForgotPasswordComponent_Conditional_52_Conditional_0_Template(rf, ctx) { if (rf & 1) {
    i0.ɵɵelement(0, "p-message", 27);
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("text", ctx_r0.error());
} }
function ForgotPasswordComponent_Conditional_52_Conditional_9_Template(rf, ctx) { if (rf & 1) {
    const _r3 = i0.ɵɵgetCurrentView();
    i0.ɵɵelementStart(0, "app-turnstile", 35);
    i0.ɵɵlistener("tokenChange", function ForgotPasswordComponent_Conditional_52_Conditional_9_Template_app_turnstile_tokenChange_0_listener($event) { i0.ɵɵrestoreView(_r3); const ctx_r0 = i0.ɵɵnextContext(2); return i0.ɵɵresetView(ctx_r0.turnstileToken.set($event)); });
    i0.ɵɵelementEnd();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext(2);
    i0.ɵɵproperty("siteKey", ctx_r0.security.turnstileSiteKey)("action", ctx_r0.security.turnstileAction || "register");
} }
function ForgotPasswordComponent_Conditional_52_Template(rf, ctx) { if (rf & 1) {
    const _r2 = i0.ɵɵgetCurrentView();
    i0.ɵɵconditionalCreate(0, ForgotPasswordComponent_Conditional_52_Conditional_0_Template, 1, 1, "p-message", 27);
    i0.ɵɵelementStart(1, "form", 28);
    i0.ɵɵlistener("ngSubmit", function ForgotPasswordComponent_Conditional_52_Template_form_ngSubmit_1_listener() { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); return i0.ɵɵresetView(ctx_r0.submit()); });
    i0.ɵɵelementStart(2, "label", 29);
    i0.ɵɵtext(3, "Correo electr\u00F3nico ");
    i0.ɵɵelementStart(4, "b");
    i0.ɵɵtext(5, "*");
    i0.ɵɵelementEnd()();
    i0.ɵɵelementStart(6, "span", 30);
    i0.ɵɵelement(7, "i", 31);
    i0.ɵɵelementStart(8, "input", 32);
    i0.ɵɵtwoWayListener("ngModelChange", function ForgotPasswordComponent_Conditional_52_Template_input_ngModelChange_8_listener($event) { i0.ɵɵrestoreView(_r2); const ctx_r0 = i0.ɵɵnextContext(); i0.ɵɵtwoWayBindingSet(ctx_r0.email, $event) || (ctx_r0.email = $event); return i0.ɵɵresetView($event); });
    i0.ɵɵelementEnd()();
    i0.ɵɵconditionalCreate(9, ForgotPasswordComponent_Conditional_52_Conditional_9_Template, 1, 2, "app-turnstile", 33);
    i0.ɵɵelement(10, "p-button", 34);
    i0.ɵɵelementEnd();
    i0.ɵɵelementStart(11, "p", 24);
    i0.ɵɵtext(12, " \u00BFYa la recordaste? ");
    i0.ɵɵelementStart(13, "a", 25);
    i0.ɵɵtext(14, "Inicia sesi\u00F3n ");
    i0.ɵɵelement(15, "i", 26);
    i0.ɵɵelementEnd()();
} if (rf & 2) {
    const ctx_r0 = i0.ɵɵnextContext();
    i0.ɵɵconditional(ctx_r0.error() ? 0 : -1);
    i0.ɵɵadvance(8);
    i0.ɵɵtwoWayProperty("ngModel", ctx_r0.email);
    i0.ɵɵadvance();
    i0.ɵɵconditional(ctx_r0.security.turnstileSiteKey ? 9 : -1);
    i0.ɵɵadvance();
    i0.ɵɵproperty("loading", ctx_r0.loading())("disabled", ctx_r0.loading());
    i0.ɵɵadvance(3);
    i0.ɵɵproperty("routerLink", ctx_r0.loginPath);
} }
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
/**
 * Solicitud del enlace de recuperación. La misma pantalla atiende a empresas
 * (`/forgot-password`) y a empleados (`/employee/forgot-password`); el modo se
 * deduce de la ruta para no duplicar el formulario.
 */
class ForgotPasswordComponent {
    api = inject(ApiService);
    silent = SILENT_AUTH_CONTEXT;
    route = inject(ActivatedRoute);
    config = inject(FOUNDATION_CONFIG);
    product = this.config.product;
    security = this.config.security;
    turnstile;
    employeeMode = this.route.snapshot.routeConfig?.path?.startsWith("employee/") ?? false;
    loginPath = this.employeeMode ? "/employee/login" : "/login";
    email = "";
    turnstileToken = signal("", ...(ngDevMode ? [{ debugName: "turnstileToken" }] : /* istanbul ignore next */ []));
    sent = signal(false, ...(ngDevMode ? [{ debugName: "sent" }] : /* istanbul ignore next */ []));
    loading = signal(false, ...(ngDevMode ? [{ debugName: "loading" }] : /* istanbul ignore next */ []));
    error = signal(null, ...(ngDevMode ? [{ debugName: "error" }] : /* istanbul ignore next */ []));
    get captchaRequired() {
        return Boolean(this.security?.turnstileSiteKey);
    }
    async submit() {
        this.error.set(null);
        const email = this.email.trim();
        if (!email) {
            this.error.set("Escribe el correo de tu cuenta.");
            return;
        }
        if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
            this.error.set("Escribe un correo electrónico válido.");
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
            ? "/foundation/auth/employees/forgot-password"
            : "/foundation/auth/users/forgot-password";
        this.api
            .post(endpoint, {
            email,
            ...(turnstileToken ? { turnstileToken } : {}),
        }, this.silent)
            .subscribe({
            next: () => {
                this.loading.set(false);
                this.sent.set(true);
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
                this.error.set(err?.error?.message ?? "No pudimos procesar la solicitud. Inténtalo de nuevo.");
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
    static ɵfac = function ForgotPasswordComponent_Factory(__ngFactoryType__) { return new (__ngFactoryType__ || ForgotPasswordComponent)(); };
    static ɵcmp = /*@__PURE__*/ i0.ɵɵdefineComponent({ type: ForgotPasswordComponent, selectors: [["app-forgot-password"]], viewQuery: function ForgotPasswordComponent_Query(rf, ctx) { if (rf & 1) {
            i0.ɵɵviewQuery(TurnstileWidgetComponent, 5);
        } if (rf & 2) {
            let _t;
            i0.ɵɵqueryRefresh(_t = i0.ɵɵloadQuery()) && (ctx.turnstile = _t.first);
        } }, decls: 55, vars: 9, consts: [[1, "auth-page"], [1, "auth-art"], [1, "brand", "brand--light", 3, "routerLink"], [1, "brand-mark"], ["alt", "", "aria-hidden", "true", 3, "src"], [1, "brand-copy"], [1, "auth-art-copy"], [1, "art-kicker"], [1, "pi", "pi-key"], [1, "art-orbit", "orbit-one"], [1, "art-orbit", "orbit-two"], [1, "art-card", "art-card--one"], [1, "art-card-icon"], [1, "pi", "pi-shield"], [1, "pi", "pi-check-circle", "art-check"], [1, "art-footer"], [1, "auth-form-side"], [1, "auth-mobile-brand"], [1, "brand", 3, "routerLink"], [1, "auth-form-wrap"], [1, "auth-overline"], [1, "auth-lead"], [1, "auth-legal"], ["severity", "success", "text", "Si el correo est\u00E1 registrado, enviamos el enlace. Revisa tambi\u00E9n la carpeta de spam.", "aria-live", "polite", 1, "auth-message"], [1, "auth-switch"], [3, "routerLink"], [1, "pi", "pi-arrow-up-right"], ["severity", "error", "aria-live", "polite", 1, "auth-message", 3, "text"], [1, "auth-form", 3, "ngSubmit"], ["for", "email", 1, "field-label"], [1, "input-wrap"], [1, "pi", "pi-envelope"], ["id", "email", "pInputText", "", "name", "email", "type", "email", "placeholder", "tu@correo.com", "autocomplete", "email", "required", "", "maxlength", "254", 3, "ngModelChange", "ngModel"], ["execution", "execute", 1, "auth-captcha", 3, "siteKey", "action"], ["type", "submit", "label", "Enviar enlace", "icon", "pi pi-send", "iconPos", "right", "styleClass", "auth-submit", 3, "loading", "disabled"], ["execution", "execute", 1, "auth-captcha", 3, "tokenChange", "siteKey", "action"]], template: function ForgotPasswordComponent_Template(rf, ctx) { if (rf & 1) {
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
            i0.ɵɵtext(13, " RECUPERA TU ACCESO");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(14, "h1");
            i0.ɵɵtext(15, "Sin memoria.");
            i0.ɵɵelement(16, "br");
            i0.ɵɵelementStart(17, "em");
            i0.ɵɵtext(18, "Con soluci\u00F3n.");
            i0.ɵɵelementEnd()();
            i0.ɵɵelementStart(19, "p");
            i0.ɵɵtext(20, " Escribe el correo de tu cuenta y te enviaremos un enlace para crear una contrase\u00F1a nueva. El enlace vence en 30 minutos. ");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(21, "div", 9)(22, "div", 10);
            i0.ɵɵelementStart(23, "div", 11)(24, "span", 12);
            i0.ɵɵelement(25, "i", 13);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(26, "span")(27, "small");
            i0.ɵɵtext(28, "SEGURIDAD");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(29, "strong");
            i0.ɵɵtext(30, "Tu cuenta, protegida");
            i0.ɵɵelementEnd()();
            i0.ɵɵelement(31, "i", 14);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(32, "span", 15);
            i0.ɵɵtext(33, "SI NO LO SOLICITASTE, IGNORA EL CORREO.");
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
            i0.ɵɵtext(48, "\u00BFOlvidaste tu contrase\u00F1a?");
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(49, "p", 21);
            i0.ɵɵtext(50);
            i0.ɵɵelementEnd();
            i0.ɵɵconditionalCreate(51, ForgotPasswordComponent_Conditional_51_Template, 5, 1)(52, ForgotPasswordComponent_Conditional_52_Template, 16, 6);
            i0.ɵɵelementEnd();
            i0.ɵɵelementStart(53, "span", 22);
            i0.ɵɵtext(54, " Por seguridad, la respuesta es la misma exista o no la cuenta. ");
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
            i0.ɵɵadvance(4);
            i0.ɵɵtextInterpolate1(" Te enviaremos un enlace de un solo uso al correo ", ctx.employeeMode ? "con el que te registr\u00F3 tu empresa." : "de tu cuenta.", " ");
            i0.ɵɵadvance();
            i0.ɵɵconditional(ctx.sent() ? 51 : 52);
        } }, dependencies: [FormsModule, i1.ɵNgNoValidate, i1.DefaultValueAccessor, i1.NgControlStatus, i1.NgControlStatusGroup, i1.RequiredValidator, i1.MaxLengthValidator, i1.NgModel, i1.NgForm, ButtonModule, i2.Button, InputTextModule, i3.InputText, MessageModule, i5.Message, RouterLink,
            TurnstileWidgetComponent], encapsulation: 2, changeDetection: 0 });
}
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassMetadata(ForgotPasswordComponent, [{
        type: Component,
        args: [{ selector: "app-forgot-password", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                    FormsModule,
                    ButtonModule,
                    InputTextModule,
                    MessageModule,
                    RouterLink,
                    TurnstileWidgetComponent,
                ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a [routerLink]=\"loginPath\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-key\"></i> RECUPERA TU ACCESO</span>\n      <h1>Sin memoria.<br /><em>Con soluci\u00F3n.</em></h1>\n      <p>\n        Escribe el correo de tu cuenta y te enviaremos un enlace para crear una\n        contrase\u00F1a nueva. El enlace vence en 30 minutos.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span><small>SEGURIDAD</small><strong>Tu cuenta, protegida</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">SI NO LO SOLICITASTE, IGNORA EL CORREO.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a [routerLink]=\"loginPath\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">\n        {{ employeeMode ? \"ACCESO DEL EQUIPO\" : \"RECUPERACI\u00D3N DE CONTRASE\u00D1A\" }}\n      </span>\n      <h2>\u00BFOlvidaste tu contrase\u00F1a?</h2>\n      <p class=\"auth-lead\">\n        Te enviaremos un enlace de un solo uso al correo\n        {{ employeeMode ? \"con el que te registr\u00F3 tu empresa.\" : \"de tu cuenta.\" }}\n      </p>\n\n      @if (sent()) {\n        <p-message\n          severity=\"success\"\n          text=\"Si el correo est\u00E1 registrado, enviamos el enlace. Revisa tambi\u00E9n la carpeta de spam.\"\n          class=\"auth-message\"\n          aria-live=\"polite\"\n        />\n        <p class=\"auth-switch\">\n          <a [routerLink]=\"loginPath\"\n            >Volver a iniciar sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      } @else {\n        @if (error()) {\n          <p-message\n            severity=\"error\"\n            [text]=\"error()!\"\n            class=\"auth-message\"\n            aria-live=\"polite\"\n          />\n        }\n        <form (ngSubmit)=\"submit()\" class=\"auth-form\">\n          <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n          <span class=\"input-wrap\"\n            ><i class=\"pi pi-envelope\"></i\n            ><input\n              id=\"email\"\n              pInputText\n              [(ngModel)]=\"email\"\n              name=\"email\"\n              type=\"email\"\n              placeholder=\"tu@correo.com\"\n              autocomplete=\"email\"\n              required\n              maxlength=\"254\"\n          /></span>\n          @if (security.turnstileSiteKey) {\n            <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n                 entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n            <app-turnstile\n              class=\"auth-captcha\"\n              execution=\"execute\"\n              [siteKey]=\"security.turnstileSiteKey\"\n              [action]=\"security.turnstileAction || 'register'\"\n              (tokenChange)=\"turnstileToken.set($event)\"\n            />\n          }\n          <p-button\n            type=\"submit\"\n            label=\"Enviar enlace\"\n            icon=\"pi pi-send\"\n            iconPos=\"right\"\n            [loading]=\"loading()\"\n            [disabled]=\"loading()\"\n            styleClass=\"auth-submit\"\n          />\n        </form>\n        <p class=\"auth-switch\">\n          \u00BFYa la recordaste?\n          <a [routerLink]=\"loginPath\"\n            >Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      }\n    </div>\n\n    <span class=\"auth-legal\">\n      Por seguridad, la respuesta es la misma exista o no la cuenta.\n    </span>\n  </section>\n</main>\n" }]
    }], null, { turnstile: [{
            type: ViewChild,
            args: [TurnstileWidgetComponent]
        }] }); })();
(() => { (typeof ngDevMode === "undefined" || ngDevMode) && i0.ɵsetClassDebugInfo(ForgotPasswordComponent, { className: "ForgotPasswordComponent", filePath: "lib/foundation/auth/forgot-password/forgot-password.component.ts", lineNumber: 33 }); })();

export { ForgotPasswordComponent };
//# sourceMappingURL=nemkit-foundation-web-forgot-password.component-DK5bF4Og.mjs.map
