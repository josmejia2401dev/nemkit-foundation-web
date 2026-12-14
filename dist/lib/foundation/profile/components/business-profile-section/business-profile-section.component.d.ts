import * as i0 from "@angular/core";
export interface BusinessProfileChanges {
    companyName: string;
    logoUrl: string;
    whatsapp: string;
    phone: string;
    documentType: string;
    documentNumber: string;
    nitVerificationDigit: string;
    fiscalAddress: string;
    fiscalCity: string;
    fiscalDepartment: string;
    taxRegime: string;
    invoiceResolutionNumber: string;
    invoiceResolutionDate: string;
    invoicePrefix: string;
    invoiceRangeFrom: string;
    invoiceRangeTo: string;
    invoiceResolutionValidFrom: string;
    invoiceResolutionValidUntil: string;
}
interface BusinessProfileForm extends Omit<BusinessProfileChanges, "logoUrl"> {
    logoUrl: string;
}
export declare class BusinessProfileSectionComponent {
    readonly companyName: import("@angular/core").InputSignal<string>;
    readonly logoUrl: import("@angular/core").InputSignal<string>;
    readonly whatsapp: import("@angular/core").InputSignal<string>;
    readonly phone: import("@angular/core").InputSignal<string>;
    readonly documentType: import("@angular/core").InputSignal<string>;
    readonly documentNumber: import("@angular/core").InputSignal<string>;
    readonly nitVerificationDigit: import("@angular/core").InputSignal<string>;
    readonly fiscalAddress: import("@angular/core").InputSignal<string>;
    readonly fiscalCity: import("@angular/core").InputSignal<string>;
    readonly fiscalDepartment: import("@angular/core").InputSignal<string>;
    readonly taxRegime: import("@angular/core").InputSignal<string>;
    readonly invoiceResolutionNumber: import("@angular/core").InputSignal<string>;
    readonly invoiceResolutionDate: import("@angular/core").InputSignal<string>;
    readonly invoicePrefix: import("@angular/core").InputSignal<string>;
    readonly invoiceRangeFrom: import("@angular/core").InputSignal<string>;
    readonly invoiceRangeTo: import("@angular/core").InputSignal<string>;
    readonly invoiceResolutionValidFrom: import("@angular/core").InputSignal<string>;
    readonly invoiceResolutionValidUntil: import("@angular/core").InputSignal<string>;
    readonly saving: import("@angular/core").InputSignal<boolean>;
    readonly saveChanges: import("@angular/core").OutputEmitterRef<BusinessProfileChanges>;
    readonly name: import("@angular/core").WritableSignal<string>;
    readonly logo: import("@angular/core").WritableSignal<string>;
    readonly whatsappValue: import("@angular/core").WritableSignal<string>;
    readonly form: import("@angular/core").WritableSignal<BusinessProfileForm>;
    readonly logoError: import("@angular/core").WritableSignal<string>;
    constructor();
    setField(field: keyof BusinessProfileForm, value: string): void;
    onLogoSelected(event: Event): void;
    removeLogo(): void;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BusinessProfileSectionComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BusinessProfileSectionComponent, "app-business-profile-section", never, { "companyName": { "alias": "companyName"; "required": false; "isSignal": true; }; "logoUrl": { "alias": "logoUrl"; "required": false; "isSignal": true; }; "whatsapp": { "alias": "whatsapp"; "required": false; "isSignal": true; }; "phone": { "alias": "phone"; "required": false; "isSignal": true; }; "documentType": { "alias": "documentType"; "required": false; "isSignal": true; }; "documentNumber": { "alias": "documentNumber"; "required": false; "isSignal": true; }; "nitVerificationDigit": { "alias": "nitVerificationDigit"; "required": false; "isSignal": true; }; "fiscalAddress": { "alias": "fiscalAddress"; "required": false; "isSignal": true; }; "fiscalCity": { "alias": "fiscalCity"; "required": false; "isSignal": true; }; "fiscalDepartment": { "alias": "fiscalDepartment"; "required": false; "isSignal": true; }; "taxRegime": { "alias": "taxRegime"; "required": false; "isSignal": true; }; "invoiceResolutionNumber": { "alias": "invoiceResolutionNumber"; "required": false; "isSignal": true; }; "invoiceResolutionDate": { "alias": "invoiceResolutionDate"; "required": false; "isSignal": true; }; "invoicePrefix": { "alias": "invoicePrefix"; "required": false; "isSignal": true; }; "invoiceRangeFrom": { "alias": "invoiceRangeFrom"; "required": false; "isSignal": true; }; "invoiceRangeTo": { "alias": "invoiceRangeTo"; "required": false; "isSignal": true; }; "invoiceResolutionValidFrom": { "alias": "invoiceResolutionValidFrom"; "required": false; "isSignal": true; }; "invoiceResolutionValidUntil": { "alias": "invoiceResolutionValidUntil"; "required": false; "isSignal": true; }; "saving": { "alias": "saving"; "required": false; "isSignal": true; }; }, { "saveChanges": "saveChanges"; }, never, never, true, never>;
}
export {};
