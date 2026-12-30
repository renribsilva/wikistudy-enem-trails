import type { EnemAreaCode } from "../types/index.js";
import type { ThematicUnit } from "../schemas/index.js";
export type { SkillCoverage, CompetencyCoverage, } from "./coverage.js";
/** Idioma de língua estrangeira escolhido pelo estudante. */
export type ForeignLanguage = NonNullable<ThematicUnit["language"]>;
/** Retorna `undefined` quando a habilidade não existe. */
export declare function getSkillCoverage(skill: string, doneIds: readonly string[], language?: ForeignLanguage): import("./coverage.js").SkillCoverage | undefined;
/** Retorna `undefined` quando a competência não existe. */
export declare function getCompetencyCoverage(area: EnemAreaCode, competence: number, doneIds: readonly string[], language?: ForeignLanguage): import("./coverage.js").CompetencyCoverage | undefined;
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
export declare function getThemeCoverage(themeId: string, doneIds: readonly string[], language?: ForeignLanguage): ThemeCoverage | undefined;
export type StudyTimeFilter = {
    moduleId?: string;
    themeId?: string;
    thematicUnitId?: string;
    skill?: string;
    language?: ForeignLanguage;
};
/**
 * Soma, em minutos, o tempo mínimo dos tópicos que atendem a todos os filtros.
 * Cada tópico entra uma só vez. Sem filtros, é o tempo do curso todo.
 */
export declare function getStudyTime(filter?: StudyTimeFilter): number;
//# sourceMappingURL=index.d.ts.map