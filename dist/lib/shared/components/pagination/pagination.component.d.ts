import { EventEmitter } from "@angular/core";
import * as i0 from "@angular/core";
export declare const DEFAULT_PAGE_SIZE = 10;
export declare class PaginationComponent {
    page: number;
    pageSize: number;
    totalItems: number;
    itemLabel: string;
    pageChange: EventEmitter<number>;
    get totalPages(): number;
    get firstItem(): number;
    get lastItem(): number;
    get canGoPrevious(): boolean;
    get canGoNext(): boolean;
    goTo(page: number): void;
    static ɵfac: i0.ɵɵFactoryDeclaration<PaginationComponent, never>;
    static ɵcmp: i0.ɵɵComponentDeclaration<PaginationComponent, "app-pagination", never, { "page": { "alias": "page"; "required": false; }; "pageSize": { "alias": "pageSize"; "required": false; }; "totalItems": { "alias": "totalItems"; "required": false; }; "itemLabel": { "alias": "itemLabel"; "required": false; }; }, { "pageChange": "pageChange"; }, never, never, true, never>;
}
