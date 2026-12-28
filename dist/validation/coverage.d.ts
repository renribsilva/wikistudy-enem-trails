import type { ReadonlyLearningTrail } from "../trails/index.js";
/**
 * Verifica o padrão do pacote:
 * - uma trilha por competência;
 * - um módulo por habilidade, com uma única habilidade cada;
 * - a trilha declara e cobre todas as habilidades da competência.
 *
 * Lança um erro caso encontre inconsistências.
 */
export declare function validateSkillCoverage(trails: readonly ReadonlyLearningTrail[]): void;
//# sourceMappingURL=coverage.d.ts.map