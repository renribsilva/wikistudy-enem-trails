import type { ForeignLanguage } from "../progress/index.js";
export type UnitMetadata = {
    id: string;
    title: string;
    counts: {
        topics: number;
    };
    studyMinutes: number;
};
export type ThemeMetadata = {
    id: string;
    title: string;
    counts: {
        thematicUnits: number;
        topics: number;
    };
    studyMinutes: number;
    thematicUnits: UnitMetadata[];
};
export type ModuleMetadata = {
    id: string;
    title: string;
    counts: {
        themes: number;
        thematicUnits: number;
        topics: number;
    };
    studyMinutes: number;
    themes: ThemeMetadata[];
};
export type Metadata = {
    version: string;
    reference: string;
    counts: {
        modules: number;
        themes: number;
        thematicUnits: number;
        topics: number;
    };
    studyMinutes: number;
    modules: ModuleMetadata[];
};
/**
 * Contagens e tempos do curso, por módulo, tema e unidade temática.
 * Informe o idioma para deixar de fora as unidades do outro.
 */
export declare function getMetadata(language?: ForeignLanguage): Metadata;
//# sourceMappingURL=index.d.ts.map