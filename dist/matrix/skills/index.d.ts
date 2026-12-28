import type { EnemAreaCode } from "../../types/index.js";
/**
 * Sem `areaCode`, retorna as habilidades de todas as áreas.
 * Retorna uma lista vazia quando o código não é de uma área.
 */
export declare function getSkills(areaCode?: EnemAreaCode): readonly {
    readonly code: string;
    readonly competence: number;
    readonly description: string;
}[];
export declare function getSkillsByCompetence(areaCode: EnemAreaCode, competence: number): {
    readonly code: string;
    readonly competence: number;
    readonly description: string;
}[];
export declare function getSkillByCode(code: string): {
    readonly code: string;
    readonly competence: number;
    readonly description: string;
} | undefined;
//# sourceMappingURL=index.d.ts.map