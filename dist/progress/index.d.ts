import type { EnemAreaCode } from "../types/index.js";
export type { SkillCoverage, CompetencyCoverage } from "./coverage.js";
/** Retorna `undefined` quando a habilidade não existe. */
export declare function getSkillCoverage(skill: string, doneIds: readonly string[]): import("./coverage.js").SkillCoverage | undefined;
/** Retorna `undefined` quando a competência não existe. */
export declare function getCompetencyCoverage(area: EnemAreaCode, competence: number, doneIds: readonly string[]): import("./coverage.js").CompetencyCoverage | undefined;
//# sourceMappingURL=index.d.ts.map