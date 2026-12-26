import * as i0 from '@angular/core';
import { inject, signal, ViewChild, ChangeDetectionStrategy, Component } from '@angular/core';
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
    async submit(form, _event) {
        this.error.set(null);
        if (form.invalid) {
            form.control.markAllAsTouched();
            return;
        }
        const email = this.email.trim();
        if (!email) {
            form.control.get("email")?.setErrors({ required: true });
            form.control.markAllAsTouched();
            this.error.set("Escribe el correo de tu cuenta.");
            return;
        }
        if (email.length > 254 || !EMAIL_PATTERN.test(email)) {
            form.control.get("email")?.setErrors({ email: true });
            form.control.markAllAsTouched();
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
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ForgotPasswordComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ForgotPasswordComponent, isStandalone: true, selector: "app-forgot-password", viewQueries: [{ propertyName: "turnstile", first: true, predicate: TurnstileWidgetComponent, descendants: true }], ngImport: i0, template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a [routerLink]=\"loginPath\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-key\"></i> RECUPERA TU ACCESO</span>\n      <h1>Sin memoria.<br /><em>Con soluci\u00F3n.</em></h1>\n      <p>\n        Escribe el correo de tu cuenta y te enviaremos un enlace para crear una\n        contrase\u00F1a nueva. El enlace vence en 30 minutos.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span><small>SEGURIDAD</small><strong>Tu cuenta, protegida</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">SI NO LO SOLICITASTE, IGNORA EL CORREO.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a [routerLink]=\"loginPath\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">\n        {{ employeeMode ? \"ACCESO DEL EQUIPO\" : \"RECUPERACI\u00D3N DE CONTRASE\u00D1A\" }}\n      </span>\n      <h2>\u00BFOlvidaste tu contrase\u00F1a?</h2>\n      <p class=\"auth-lead\">\n        Te enviaremos un enlace de un solo uso al correo\n        {{ employeeMode ? \"con el que te registr\u00F3 tu empresa.\" : \"de tu cuenta.\" }}\n      </p>\n\n      @if (sent()) {\n        <p-message\n          severity=\"success\"\n          text=\"Si el correo est\u00E1 registrado, enviamos el enlace. Revisa tambi\u00E9n la carpeta de spam.\"\n          class=\"auth-message\"\n          aria-live=\"polite\"\n        />\n        <p class=\"auth-switch\">\n          <a [routerLink]=\"loginPath\"\n            >Volver a iniciar sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      } @else {\n        @if (error()) {\n          <p-message\n            severity=\"error\"\n            [text]=\"error()!\"\n            class=\"auth-message\"\n            aria-live=\"polite\"\n          />\n        }\n        <form #forgotForm=\"ngForm\" (ngSubmit)=\"submit(forgotForm, $event)\" class=\"auth-form\" novalidate>\n          <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n          <span class=\"input-wrap\"\n            ><i class=\"pi pi-envelope\"></i\n            ><input\n              id=\"email\"\n              pInputText\n              [(ngModel)]=\"email\"\n              name=\"email\"\n              type=\"email\"\n              placeholder=\"tu@correo.com\"\n              autocomplete=\"email\"\n              required\n              maxlength=\"254\"\n          /></span>\n          @if (security.turnstileSiteKey) {\n            <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n                 entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n            <app-turnstile\n              class=\"auth-captcha\"\n              execution=\"execute\"\n              [siteKey]=\"security.turnstileSiteKey\"\n              [action]=\"security.turnstileAction || 'register'\"\n              (tokenChange)=\"turnstileToken.set($event)\"\n            />\n          }\n          <p-button\n            type=\"submit\"\n            label=\"Enviar enlace\"\n            icon=\"pi pi-send\"\n            iconPos=\"right\"\n            [loading]=\"loading()\"\n            [disabled]=\"loading()\"\n            styleClass=\"auth-submit\"\n          />\n        </form>\n        <p class=\"auth-switch\">\n          \u00BFYa la recordaste?\n          <a [routerLink]=\"loginPath\"\n            >Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      }\n    </div>\n\n    <span class=\"auth-legal\">\n      Por seguridad, la respuesta es la misma exista o no la cuenta.\n      <span class=\"auth-attribution\"> \u00B7 <a href=\"https://db-ip.com\" target=\"_blank\" rel=\"noopener\">IP Geolocation by DB-IP</a></span>\n    </span>\n  </section>\n</main>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "ngmodule", type: InputTextModule }, { kind: "directive", type: i3.InputText, selector: "[pInputText]", inputs: ["hostName", "ptInputText", "pInputTextPT", "pInputTextUnstyled", "pSize", "variant", "fluid", "invalid"] }, { kind: "ngmodule", type: MessageModule }, { kind: "component", type: i5.Message, selector: "p-message", inputs: ["severity", "text", "escape", "style", "styleClass", "closable", "icon", "closeIcon", "life", "showTransitionOptions", "hideTransitionOptions", "size", "variant", "motionOptions"], outputs: ["onClose"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: TurnstileWidgetComponent, selector: "app-turnstile", inputs: ["siteKey", "action", "theme", "language", "execution"], outputs: ["tokenChange", "failed"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ForgotPasswordComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-forgot-password", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        FormsModule,
                        ButtonModule,
                        InputTextModule,
                        MessageModule,
                        RouterLink,
                        TurnstileWidgetComponent,
                    ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a [routerLink]=\"loginPath\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-key\"></i> RECUPERA TU ACCESO</span>\n      <h1>Sin memoria.<br /><em>Con soluci\u00F3n.</em></h1>\n      <p>\n        Escribe el correo de tu cuenta y te enviaremos un enlace para crear una\n        contrase\u00F1a nueva. El enlace vence en 30 minutos.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span><small>SEGURIDAD</small><strong>Tu cuenta, protegida</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">SI NO LO SOLICITASTE, IGNORA EL CORREO.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a [routerLink]=\"loginPath\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">\n        {{ employeeMode ? \"ACCESO DEL EQUIPO\" : \"RECUPERACI\u00D3N DE CONTRASE\u00D1A\" }}\n      </span>\n      <h2>\u00BFOlvidaste tu contrase\u00F1a?</h2>\n      <p class=\"auth-lead\">\n        Te enviaremos un enlace de un solo uso al correo\n        {{ employeeMode ? \"con el que te registr\u00F3 tu empresa.\" : \"de tu cuenta.\" }}\n      </p>\n\n      @if (sent()) {\n        <p-message\n          severity=\"success\"\n          text=\"Si el correo est\u00E1 registrado, enviamos el enlace. Revisa tambi\u00E9n la carpeta de spam.\"\n          class=\"auth-message\"\n          aria-live=\"polite\"\n        />\n        <p class=\"auth-switch\">\n          <a [routerLink]=\"loginPath\"\n            >Volver a iniciar sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      } @else {\n        @if (error()) {\n          <p-message\n            severity=\"error\"\n            [text]=\"error()!\"\n            class=\"auth-message\"\n            aria-live=\"polite\"\n          />\n        }\n        <form #forgotForm=\"ngForm\" (ngSubmit)=\"submit(forgotForm, $event)\" class=\"auth-form\" novalidate>\n          <label class=\"field-label\" for=\"email\">Correo electr\u00F3nico <b>*</b></label>\n          <span class=\"input-wrap\"\n            ><i class=\"pi pi-envelope\"></i\n            ><input\n              id=\"email\"\n              pInputText\n              [(ngModel)]=\"email\"\n              name=\"email\"\n              type=\"email\"\n              placeholder=\"tu@correo.com\"\n              autocomplete=\"email\"\n              required\n              maxlength=\"254\"\n          /></span>\n          @if (security.turnstileSiteKey) {\n            <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n                 entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n            <app-turnstile\n              class=\"auth-captcha\"\n              execution=\"execute\"\n              [siteKey]=\"security.turnstileSiteKey\"\n              [action]=\"security.turnstileAction || 'register'\"\n              (tokenChange)=\"turnstileToken.set($event)\"\n            />\n          }\n          <p-button\n            type=\"submit\"\n            label=\"Enviar enlace\"\n            icon=\"pi pi-send\"\n            iconPos=\"right\"\n            [loading]=\"loading()\"\n            [disabled]=\"loading()\"\n            styleClass=\"auth-submit\"\n          />\n        </form>\n        <p class=\"auth-switch\">\n          \u00BFYa la recordaste?\n          <a [routerLink]=\"loginPath\"\n            >Inicia sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      }\n    </div>\n\n    <span class=\"auth-legal\">\n      Por seguridad, la respuesta es la misma exista o no la cuenta.\n      <span class=\"auth-attribution\"> \u00B7 <a href=\"https://db-ip.com\" target=\"_blank\" rel=\"noopener\">IP Geolocation by DB-IP</a></span>\n    </span>\n  </section>\n</main>\n" }]
        }], propDecorators: { turnstile: [{
                type: ViewChild,
                args: [TurnstileWidgetComponent]
            }] } });

export { ForgotPasswordComponent };
//# sourceMappingURL=nemkit-foundation-web-forgot-password.component-C3fYKqAy.mjs.map
