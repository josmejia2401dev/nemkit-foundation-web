import { EventEmitter, OnChanges, SimpleChanges } from "@angular/core";
import * as i0 from "@angular/core";
export interface BusinessProfileChanges {
    companyName: string;
}
export declare class BusinessProfileSectionComponent implements OnChanges {
    companyName: string;
    saving: boolean;
    saveChanges: EventEmitter<BusinessProfileChanges>;
    name: string;
    ngOnChanges(_changes: SimpleChanges): void;
    submit(): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<BusinessProfileSectionComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<BusinessProfileSectionComponent, "app-business-profile-section", never, { "companyName": { "alias": "companyName"; "required": false; }; "saving": { "alias": "saving"; "required": false; }; }, { "saveChanges": "saveChanges"; }, never, never, true, never>;
}
