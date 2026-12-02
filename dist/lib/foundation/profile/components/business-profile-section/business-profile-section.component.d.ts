import * as i0 from "@angular/core";
export interface BusinessProfileChanges {
    companyName: string;
    logoUrl: string;
    whatsapp: string;
}
export declare class BusinessProfileSectionComponent {
    readonly companyName: import("@angular/core").InputSignal<string>;
    readonly logoUrl: import("@angular/core").InputSignal<string>;
    readonly whatsapp: import("@angular/core").InputSignal<string>;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly saveChanges: import("@angular/core").OutputEmitterRef<BusinessProfileChanges>;
    readonly name: import("@angular/core").WritableSignal<string>;
    readonly logo: import("@angular/core").WritableSignal<string>;
    readonly whatsappValue: import("@angular/core").WritableSignal<string>;
    readonly logoError: import("@angular/core").WritableSignal<string>;
    constructor();
    onLogoSelected(event: Event): void;
    removeLogo(): void;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BusinessProfileSectionComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BusinessProfileSectionComponent, "app-business-profile-section", never, { "companyName": { "alias": "companyName"; "required": false; "isSignal": true; }; "logoUrl": { "alias": "logoUrl"; "required": false; "isSignal": true; }; "whatsapp": { "alias": "whatsapp"; "required": false; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; }, { "saveChanges": "saveChanges"; }, never, never, true, never>;
}
