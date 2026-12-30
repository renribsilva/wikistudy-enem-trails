import type { ForeignLanguage } from "../progress/index.js";
export type SchedulableUnit = {
    id: string;
    type: "topic" | "prerequisite";
    moduleId: string;
    themeId: string;
    thematicUnitId: string;
    durationInMinutes: number;
    skills: string[];
    prerequisiteIds: string[];
};
export type SchedulableUnitsFilter = {
    language?: ForeignLanguage;
    doneIds?: readonly string[];
};
/**
 * Unidades que ainda podem ser programadas: os tópicos pendentes e, antes
 * deles, os pré-requisitos pendentes de que dependem, cada um uma só vez.
 * Informe o idioma para deixar de fora as unidades do outro.
 */
export declare function getSchedulableUnits(filter?: SchedulableUnitsFilter): SchedulableUnit[];
//# sourceMappingURL=index.d.ts.map