import { Routes } from "@angular/router";
export interface FoundationAuthRouteOptions {
    supportsEmailVerification?: boolean;
    supportsEmployeeLogin?: boolean;
}
/** Rutas de autenticación compartidas, filtradas por capacidades del producto. */
export declare function createFoundationAuthRoutes(options?: FoundationAuthRouteOptions): Routes;
/** Compatibilidad: todas las rutas disponibles. */
export declare const foundationAuthRoutes: Routes;
