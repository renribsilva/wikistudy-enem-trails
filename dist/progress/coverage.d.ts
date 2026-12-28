import type { ThematicUnitTopic } from "../schemas/index.js";
import type { EnemAreaCode } from "../types/index.js";
export type SkillCoverage = {
    skill: string;
    done: number;
    total: number;
    /** De 0 a 1. É `null` enquanto o mapeamento não estiver completo. */
    ratio: number | null;
};
export type CompetencyCoverage = {
    /** Média das habilidades. É `null` se alguma delas não tiver porcentagem. */
    ratio: number | null;
    skills: SkillCoverage[];
};
export declare function computeSkillCoverage(topics: readonly ThematicUnitTopic[], mapped: readonly string[], skill: string, doneIds: readonly string[]): SkillCoverage;
/** Retorna `undefined` quando a competência não existe. */
export declare function computeCompetencyCoverage(topics: readonly ThematicUnitTopic[], mapped: readonly string[], area: EnemAreaCode, competence: number, doneIds: readonly string[]): CompetencyCoverage | undefined;
export declare function isSkill(code: string): boolean;
//# sourceMappingURL=coverage.d.ts.map