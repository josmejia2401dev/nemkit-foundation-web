import { UserProfileSecurity } from "../../profile.models";
import * as i0 from "@angular/core";
/** Estado de seguridad de la cuenta y acceso al cambio de contraseña. */
export declare class ProfileSecurityCardComponent {
    readonly security: import("@angular/core").InputSignal<UserProfileSecurity>;
    readonly changePassword: import("@angular/core").OutputEmitterRef<void>;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfileSecurityCardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfileSecurityCardComponent, "app-profile-security-card", never, { "security": { "alias": "security"; "required": true; "isSignal": true; }; }, { "changePassword": "changePassword"; }, never, never, true, never>;
}
