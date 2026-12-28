import type { EnemAreaCode } from "../types/index.js";
export type { SkillCoverage, CompetencyCoverage, } from "./coverage.js";
/** Retorna `undefined` quando a habilidade não existe. */
export declare function getSkillCoverage(skill: string, doneIds: readonly string[]): import("./coverage.js").SkillCoverage | undefined;
/** Retorna `undefined` quando a competência não existe. */
export declare function getCompetencyCoverage(area: EnemAreaCode, competence: number, doneIds: readonly string[]): import("./coverage.js").CompetencyCoverage | undefined;
export type ThemeCoverage = {
    themeId: string;
    done: number;
    total: number;
    /** De 0 a 1. É `null` quando o tema não tem itens a concluir. */
    ratio: number | null;
};
/**
 * Nos temas de conceitos conta as unidades concluídas; nos demais, os tópicos.
 * Retorna `undefined` quando o tema não existe.
 */
export declare function getThemeCoverage(themeId: string, doneIds: readonly string[]): ThemeCoverage | undefined;
//# sourceMappingURL=index.d.ts.map