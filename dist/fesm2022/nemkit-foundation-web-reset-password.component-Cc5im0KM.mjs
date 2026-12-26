import { Location } from '@angular/common';
import * as i0 from '@angular/core';
import { inject, signal, ViewChild, ChangeDetectionStrategy, Component } from '@angular/core';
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
    async submit(form, _event) {
        this.error.set(null);
        if (form.invalid) {
            form.control.markAllAsTouched();
            return;
        }
        if (!this.token.trim()) {
            form.control.get("token")?.setErrors({ required: true });
            form.control.markAllAsTouched();
            this.error.set("Abre el enlace del correo o pega el código que recibiste.");
            return;
        }
        const policyError = validatePassword(this.newPassword);
        if (policyError) {
            form.control.get("newPassword")?.setErrors({ policy: true });
            form.control.markAllAsTouched();
            this.error.set(policyError);
            return;
        }
        if (this.newPassword !== this.confirmPassword) {
            form.control.get("confirmPassword")?.setErrors({ mismatch: true });
            form.control.markAllAsTouched();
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
    static ɵfac = i0.ɵɵngDeclareFactory({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ResetPasswordComponent, deps: [], target: i0.ɵɵFactoryTarget.Component });
    static ɵcmp = i0.ɵɵngDeclareComponent({ minVersion: "17.0.0", version: "21.2.27", type: ResetPasswordComponent, isStandalone: true, selector: "app-reset-password", viewQueries: [{ propertyName: "turnstile", first: true, predicate: TurnstileWidgetComponent, descendants: true }], ngImport: i0, template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a [routerLink]=\"loginPath\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-lock\"></i> NUEVA CONTRASE\u00D1A</span>\n      <h1>Entra de nuevo.<br /><em>Con otra llave.</em></h1>\n      <p>\n        Crea una contrase\u00F1a de al menos 10 caracteres. Al guardarla cerraremos\n        las sesiones abiertas de esta cuenta por seguridad.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span><small>SEGURIDAD</small><strong>Un solo uso</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">EL ENLACE VENCE EN 30 MINUTOS.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a [routerLink]=\"loginPath\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">\n        {{ employeeMode ? \"ACCESO DEL EQUIPO\" : \"RECUPERACI\u00D3N DE CONTRASE\u00D1A\" }}\n      </span>\n      <h2>Crea tu nueva contrase\u00F1a</h2>\n\n      @if (done()) {\n        <p-message\n          severity=\"success\"\n          text=\"Contrase\u00F1a actualizada. Ya puedes iniciar sesi\u00F3n con la nueva.\"\n          class=\"auth-message\"\n          aria-live=\"polite\"\n        />\n        <p class=\"auth-switch\">\n          <a [routerLink]=\"loginPath\"\n            >Iniciar sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      } @else {\n        <p class=\"auth-lead\">\n          Si el c\u00F3digo no lleg\u00F3 con el enlace, p\u00E9galo aqu\u00ED y define la nueva\n          contrase\u00F1a.\n        </p>\n        @if (error()) {\n          <p-message\n            severity=\"error\"\n            [text]=\"error()!\"\n            class=\"auth-message\"\n            aria-live=\"polite\"\n          />\n        }\n        <form #resetForm=\"ngForm\" (ngSubmit)=\"submit(resetForm, $event)\" class=\"auth-form\" novalidate>\n          <label class=\"field-label\" for=\"token\">C\u00F3digo del correo <b>*</b></label>\n          <span class=\"input-wrap\"\n            ><i class=\"pi pi-key\"></i\n            ><input\n              id=\"token\"\n              pInputText\n              [(ngModel)]=\"token\"\n              name=\"token\"\n              placeholder=\"Pega el c\u00F3digo del correo\"\n              autocomplete=\"off\"\n              maxlength=\"512\"\n              required\n          /></span>\n          <label class=\"field-label\" for=\"newPassword\">Nueva contrase\u00F1a <b>*</b></label>\n          <p-password\n            inputId=\"newPassword\"\n            [(ngModel)]=\"newPassword\"\n            name=\"newPassword\"\n            placeholder=\"M\u00EDnimo 10 caracteres\"\n            autocomplete=\"new-password\"\n            [toggleMask]=\"true\"\n            [feedback]=\"false\"\n            [maxLength]=\"128\"\n            styleClass=\"auth-password\"\n            inputStyleClass=\"auth-password-input\"\n            required\n          />\n          <div class=\"password-strength\" aria-live=\"polite\">\n            <div\n              class=\"password-strength-meter\"\n              [class.password-strength--weak]=\"strength().score === 1\"\n              [class.password-strength--medium]=\"strength().score === 2\"\n              [class.password-strength--strong]=\"strength().score === 3\"\n            ><span></span></div>\n            <span class=\"password-strength-label\">{{ strength().label }}</span>\n          </div>\n          <p class=\"password-hint\">\n            M\u00EDnimo 10 caracteres, con al menos una letra y un n\u00FAmero.\n          </p>\n          <ul class=\"password-rule-list\">\n            <li [class.password-rule-ok]=\"newPassword.length >= passwordMinLength\">\n              <i class=\"pi pi-check\" aria-hidden=\"true\"></i>\n              Al menos 10 caracteres\n            </li>\n            <li [class.password-rule-ok]=\"hasLetterAndNumber()\">\n              <i class=\"pi pi-check\" aria-hidden=\"true\"></i>\n              Al menos una letra y un n\u00FAmero\n            </li>\n          </ul>\n          <label class=\"field-label\" for=\"confirmPassword\">Repite la contrase\u00F1a <b>*</b></label>\n          <p-password\n            inputId=\"confirmPassword\"\n            [(ngModel)]=\"confirmPassword\"\n            name=\"confirmPassword\"\n            placeholder=\"Repite la contrase\u00F1a\"\n            autocomplete=\"new-password\"\n            [toggleMask]=\"true\"\n            [feedback]=\"false\"\n            [maxLength]=\"128\"\n            styleClass=\"auth-password\"\n            inputStyleClass=\"auth-password-input\"\n            required\n          />\n          @if (security.turnstileSiteKey) {\n            <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n                 entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n            <app-turnstile\n              class=\"auth-captcha\"\n              execution=\"execute\"\n              [siteKey]=\"security.turnstileSiteKey\"\n              [action]=\"security.turnstileAction || 'register'\"\n              (tokenChange)=\"turnstileToken.set($event)\"\n            />\n          }\n          <p-button\n            type=\"submit\"\n            label=\"Guardar contrase\u00F1a\"\n            icon=\"pi pi-check\"\n            iconPos=\"right\"\n            [loading]=\"loading()\"\n            [disabled]=\"loading()\"\n            styleClass=\"auth-submit\"\n          />\n        </form>\n        <p class=\"auth-switch\">\n          \u00BFEl enlace venci\u00F3?\n          <a [routerLink]=\"forgotPath\"\n            >Solicita otro <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      }\n    </div>\n\n    <span class=\"auth-legal\">\n      Al guardar, las sesiones abiertas de la cuenta se cierran.\n      <span class=\"auth-attribution\"> \u00B7 <a href=\"https://db-ip.com\" target=\"_blank\" rel=\"noopener\">IP Geolocation by DB-IP</a></span>\n    </span>\n  </section>\n</main>\n", dependencies: [{ kind: "ngmodule", type: FormsModule }, { kind: "directive", type: i1.ɵNgNoValidate, selector: "form:not([ngNoForm]):not([ngNativeValidate])" }, { kind: "directive", type: i1.DefaultValueAccessor, selector: "input:not([type=checkbox])[formControlName],textarea[formControlName],input:not([type=checkbox])[formControl],textarea[formControl],input:not([type=checkbox])[ngModel],textarea[ngModel],[ngDefaultControl]" }, { kind: "directive", type: i1.NgControlStatus, selector: "[formControlName],[ngModel],[formControl]" }, { kind: "directive", type: i1.NgControlStatusGroup, selector: "[formGroupName],[formArrayName],[ngModelGroup],[formGroup],[formArray],form:not([ngNoForm]),[ngForm]" }, { kind: "directive", type: i1.RequiredValidator, selector: ":not([type=checkbox])[required][formControlName],:not([type=checkbox])[required][formControl],:not([type=checkbox])[required][ngModel]", inputs: ["required"] }, { kind: "directive", type: i1.MaxLengthValidator, selector: "[maxlength][formControlName],[maxlength][formControl],[maxlength][ngModel]", inputs: ["maxlength"] }, { kind: "directive", type: i1.NgModel, selector: "[ngModel]:not([formControlName]):not([formControl])", inputs: ["name", "disabled", "ngModel", "ngModelOptions"], outputs: ["ngModelChange"], exportAs: ["ngModel"] }, { kind: "directive", type: i1.NgForm, selector: "form:not([ngNoForm]):not([formGroup]):not([formArray]),ng-form,[ngForm]", inputs: ["ngFormOptions"], outputs: ["ngSubmit"], exportAs: ["ngForm"] }, { kind: "ngmodule", type: ButtonModule }, { kind: "component", type: i2.Button, selector: "p-button", inputs: ["hostName", "type", "badge", "disabled", "raised", "rounded", "text", "plain", "outlined", "link", "tabindex", "size", "variant", "style", "styleClass", "badgeClass", "badgeSeverity", "ariaLabel", "autofocus", "iconPos", "icon", "label", "loading", "loadingIcon", "severity", "buttonProps", "fluid"], outputs: ["onClick", "onFocus", "onBlur"] }, { kind: "ngmodule", type: InputTextModule }, { kind: "directive", type: i3.InputText, selector: "[pInputText]", inputs: ["hostName", "ptInputText", "pInputTextPT", "pInputTextUnstyled", "pSize", "variant", "fluid", "invalid"] }, { kind: "ngmodule", type: PasswordModule }, { kind: "component", type: i4.Password, selector: "p-password", inputs: ["ariaLabel", "ariaLabelledBy", "label", "promptLabel", "mediumRegex", "strongRegex", "weakLabel", "mediumLabel", "maxLength", "strongLabel", "inputId", "feedback", "toggleMask", "inputStyleClass", "styleClass", "inputStyle", "showTransitionOptions", "hideTransitionOptions", "autocomplete", "placeholder", "showClear", "autofocus", "tabindex", "appendTo", "motionOptions", "overlayOptions"], outputs: ["onFocus", "onBlur", "onClear"] }, { kind: "ngmodule", type: MessageModule }, { kind: "component", type: i5.Message, selector: "p-message", inputs: ["severity", "text", "escape", "style", "styleClass", "closable", "icon", "closeIcon", "life", "showTransitionOptions", "hideTransitionOptions", "size", "variant", "motionOptions"], outputs: ["onClose"] }, { kind: "directive", type: RouterLink, selector: "[routerLink]", inputs: ["target", "queryParams", "fragment", "queryParamsHandling", "state", "info", "relativeTo", "preserveFragment", "skipLocationChange", "replaceUrl", "routerLink"] }, { kind: "component", type: TurnstileWidgetComponent, selector: "app-turnstile", inputs: ["siteKey", "action", "theme", "language", "execution"], outputs: ["tokenChange", "failed"] }], changeDetection: i0.ChangeDetectionStrategy.OnPush });
}
i0.ɵɵngDeclareClassMetadata({ minVersion: "12.0.0", version: "21.2.27", ngImport: i0, type: ResetPasswordComponent, decorators: [{
            type: Component,
            args: [{ selector: "app-reset-password", standalone: true, changeDetection: ChangeDetectionStrategy.OnPush, imports: [
                        FormsModule,
                        ButtonModule,
                        InputTextModule,
                        PasswordModule,
                        MessageModule,
                        RouterLink,
                        TurnstileWidgetComponent,
                    ], template: "<main class=\"auth-page\">\n  <div class=\"auth-art\">\n    <a [routerLink]=\"loginPath\" class=\"brand brand--light\"\n      ><span class=\"brand-mark\">\n        <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n      </span><span class=\"brand-copy\"\n        ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n      ></a\n    >\n    <div class=\"auth-art-copy\">\n      <span class=\"art-kicker\"><i class=\"pi pi-lock\"></i> NUEVA CONTRASE\u00D1A</span>\n      <h1>Entra de nuevo.<br /><em>Con otra llave.</em></h1>\n      <p>\n        Crea una contrase\u00F1a de al menos 10 caracteres. Al guardarla cerraremos\n        las sesiones abiertas de esta cuenta por seguridad.\n      </p>\n    </div>\n    <div class=\"art-orbit orbit-one\"></div>\n    <div class=\"art-orbit orbit-two\"></div>\n    <div class=\"art-card art-card--one\">\n      <span class=\"art-card-icon\"><i class=\"pi pi-shield\"></i></span\n      ><span><small>SEGURIDAD</small><strong>Un solo uso</strong></span\n      ><i class=\"pi pi-check-circle art-check\"></i>\n    </div>\n    <span class=\"art-footer\">EL ENLACE VENCE EN 30 MINUTOS.</span>\n  </div>\n\n  <section class=\"auth-form-side\">\n    <div class=\"auth-mobile-brand\">\n      <a [routerLink]=\"loginPath\" class=\"brand\"\n        ><span class=\"brand-mark\">\n          <img [src]=\"product.brandMark\" alt=\"\" aria-hidden=\"true\" />\n        </span><span class=\"brand-copy\"\n          ><strong>nemkit</strong><small>{{ product.brandLabel }}</small></span\n        ></a\n      >\n    </div>\n\n    <div class=\"auth-form-wrap\">\n      <span class=\"auth-overline\">\n        {{ employeeMode ? \"ACCESO DEL EQUIPO\" : \"RECUPERACI\u00D3N DE CONTRASE\u00D1A\" }}\n      </span>\n      <h2>Crea tu nueva contrase\u00F1a</h2>\n\n      @if (done()) {\n        <p-message\n          severity=\"success\"\n          text=\"Contrase\u00F1a actualizada. Ya puedes iniciar sesi\u00F3n con la nueva.\"\n          class=\"auth-message\"\n          aria-live=\"polite\"\n        />\n        <p class=\"auth-switch\">\n          <a [routerLink]=\"loginPath\"\n            >Iniciar sesi\u00F3n <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      } @else {\n        <p class=\"auth-lead\">\n          Si el c\u00F3digo no lleg\u00F3 con el enlace, p\u00E9galo aqu\u00ED y define la nueva\n          contrase\u00F1a.\n        </p>\n        @if (error()) {\n          <p-message\n            severity=\"error\"\n            [text]=\"error()!\"\n            class=\"auth-message\"\n            aria-live=\"polite\"\n          />\n        }\n        <form #resetForm=\"ngForm\" (ngSubmit)=\"submit(resetForm, $event)\" class=\"auth-form\" novalidate>\n          <label class=\"field-label\" for=\"token\">C\u00F3digo del correo <b>*</b></label>\n          <span class=\"input-wrap\"\n            ><i class=\"pi pi-key\"></i\n            ><input\n              id=\"token\"\n              pInputText\n              [(ngModel)]=\"token\"\n              name=\"token\"\n              placeholder=\"Pega el c\u00F3digo del correo\"\n              autocomplete=\"off\"\n              maxlength=\"512\"\n              required\n          /></span>\n          <label class=\"field-label\" for=\"newPassword\">Nueva contrase\u00F1a <b>*</b></label>\n          <p-password\n            inputId=\"newPassword\"\n            [(ngModel)]=\"newPassword\"\n            name=\"newPassword\"\n            placeholder=\"M\u00EDnimo 10 caracteres\"\n            autocomplete=\"new-password\"\n            [toggleMask]=\"true\"\n            [feedback]=\"false\"\n            [maxLength]=\"128\"\n            styleClass=\"auth-password\"\n            inputStyleClass=\"auth-password-input\"\n            required\n          />\n          <div class=\"password-strength\" aria-live=\"polite\">\n            <div\n              class=\"password-strength-meter\"\n              [class.password-strength--weak]=\"strength().score === 1\"\n              [class.password-strength--medium]=\"strength().score === 2\"\n              [class.password-strength--strong]=\"strength().score === 3\"\n            ><span></span></div>\n            <span class=\"password-strength-label\">{{ strength().label }}</span>\n          </div>\n          <p class=\"password-hint\">\n            M\u00EDnimo 10 caracteres, con al menos una letra y un n\u00FAmero.\n          </p>\n          <ul class=\"password-rule-list\">\n            <li [class.password-rule-ok]=\"newPassword.length >= passwordMinLength\">\n              <i class=\"pi pi-check\" aria-hidden=\"true\"></i>\n              Al menos 10 caracteres\n            </li>\n            <li [class.password-rule-ok]=\"hasLetterAndNumber()\">\n              <i class=\"pi pi-check\" aria-hidden=\"true\"></i>\n              Al menos una letra y un n\u00FAmero\n            </li>\n          </ul>\n          <label class=\"field-label\" for=\"confirmPassword\">Repite la contrase\u00F1a <b>*</b></label>\n          <p-password\n            inputId=\"confirmPassword\"\n            [(ngModel)]=\"confirmPassword\"\n            name=\"confirmPassword\"\n            placeholder=\"Repite la contrase\u00F1a\"\n            autocomplete=\"new-password\"\n            [toggleMask]=\"true\"\n            [feedback]=\"false\"\n            [maxLength]=\"128\"\n            styleClass=\"auth-password\"\n            inputStyleClass=\"auth-password-input\"\n            required\n          />\n          @if (security.turnstileSiteKey) {\n            <!-- El reto de Turnstile se ejecuta al enviar el formulario, no al\n                 entrar a la p\u00E1gina: solo se consume cuando hay intenci\u00F3n real. -->\n            <app-turnstile\n              class=\"auth-captcha\"\n              execution=\"execute\"\n              [siteKey]=\"security.turnstileSiteKey\"\n              [action]=\"security.turnstileAction || 'register'\"\n              (tokenChange)=\"turnstileToken.set($event)\"\n            />\n          }\n          <p-button\n            type=\"submit\"\n            label=\"Guardar contrase\u00F1a\"\n            icon=\"pi pi-check\"\n            iconPos=\"right\"\n            [loading]=\"loading()\"\n            [disabled]=\"loading()\"\n            styleClass=\"auth-submit\"\n          />\n        </form>\n        <p class=\"auth-switch\">\n          \u00BFEl enlace venci\u00F3?\n          <a [routerLink]=\"forgotPath\"\n            >Solicita otro <i class=\"pi pi-arrow-up-right\"></i\n          ></a>\n        </p>\n      }\n    </div>\n\n    <span class=\"auth-legal\">\n      Al guardar, las sesiones abiertas de la cuenta se cierran.\n      <span class=\"auth-attribution\"> \u00B7 <a href=\"https://db-ip.com\" target=\"_blank\" rel=\"noopener\">IP Geolocation by DB-IP</a></span>\n    </span>\n  </section>\n</main>\n" }]
        }], propDecorators: { turnstile: [{
                type: ViewChild,
                args: [TurnstileWidgetComponent]
            }] } });

export { ResetPasswordComponent };
//# sourceMappingURL=nemkit-foundation-web-reset-password.component-Cc5im0KM.mjs.map
