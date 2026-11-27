import { EnvironmentProviders } from "@angular/core";
/** Paletas PrimeNG por acento de producto. */
export declare const NEMKIT_PRIMARY_PALETTES: {
    readonly green: {
        readonly 50: "#EAF4EF";
        readonly 100: "#D2E8DE";
        readonly 200: "#A6D2C0";
        readonly 300: "#7BBCA2";
        readonly 400: "#4F9E7F";
        readonly 500: "#276650";
        readonly 600: "#1F5644";
        readonly 700: "#184538";
        readonly 800: "#12352B";
        readonly 900: "#0C261F";
        readonly 950: "#061812";
    };
    readonly amber: {
        readonly 50: "#FBF1E7";
        readonly 100: "#F5DFC9";
        readonly 200: "#EBC09A";
        readonly 300: "#E0A458";
        readonly 400: "#D18C43";
        readonly 500: "#B5653A";
        readonly 600: "#9C5232";
        readonly 700: "#7F412A";
        readonly 800: "#643322";
        readonly 900: "#4B271B";
        readonly 950: "#2D170F";
    };
    readonly blue: {
        readonly 50: "#EAF1FE";
        readonly 100: "#D3E1FC";
        readonly 200: "#AAC6F9";
        readonly 300: "#7FA8FF";
        readonly 400: "#5B8FF0";
        readonly 500: "#2E6FDB";
        readonly 600: "#255BB8";
        readonly 700: "#1D4793";
        readonly 800: "#163574";
        readonly 900: "#102657";
        readonly 950: "#091838";
    };
};
export type NemkitAccent = keyof typeof NEMKIT_PRIMARY_PALETTES;
/** Preset PrimeNG con la base oscura transversal y el acento del producto. */
export declare function createNemkitPreset(accent?: NemkitAccent): any;
/** HttpClient con loading, auth, errores y failover del foundation. */
export declare function provideFoundationHttp(): EnvironmentProviders;
/** PrimeNG con el tema oscuro Nemkit y el acento del producto. */
export declare function provideNemkitPrimeNG(accent?: NemkitAccent): EnvironmentProviders;
/** Locale es-CO para los pipes de Angular. */
export declare function provideFoundationLocale(): {
    provide: import("@angular/core").InjectionToken<string>;
    useValue: string;
};
