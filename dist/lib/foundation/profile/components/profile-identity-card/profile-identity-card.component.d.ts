import { OnInit } from "@angular/core";
import { UserProfile } from "../../profile.models";
import * as i0 from "@angular/core";
export interface ProfileIdentityChanges {
    fullName: string;
    email: string;
}
/** Tarjeta de identidad y edición de los datos personales del perfil. */
export declare class ProfileIdentityCardComponent implements OnInit {
    private readonly notifications;
    readonly user: import("@angular/core").InputSignal<UserProfile>;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly save: import("@angular/core").OutputEmitterRef<ProfileIdentityChanges>;
    fullName: string;
    email: string;
    ngOnInit(): void;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<ProfileIdentityCardComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<ProfileIdentityCardComponent, "app-profile-identity-card", never, { "user": { "alias": "user"; "required": true; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; }, { "save": "save"; }, never, never, true, never>;
}
