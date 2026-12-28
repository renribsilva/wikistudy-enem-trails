import type { EnemAreaCode, EnemCompetency } from "../../types/index.js";
/**
 * Sem `areaCode`, retorna as competências de todas as áreas.
 * Retorna uma lista vazia quando o código não é de uma área.
 */
export declare function getCompetencies(areaCode?: EnemAreaCode): readonly Readonly<EnemCompetency>[];
export declare function getCompetency(areaCode: EnemAreaCode, competencyCode: string): Readonly<EnemCompetency> | undefined;
//# sourceMappingURL=index.d.ts.map