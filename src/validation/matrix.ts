import { EnemMatrixSchema } from "../schemas/index.js";

import type {
  EnemAreaCode,
  EnemMatrix,
} from "../types/index.js";
import type { DeepReadonly } from "../utils/immutable.js";

const REQUIRED_AREAS: EnemAreaCode[] = [
  "LC",
  "CH",
  "CN",
  "MT",
];

/**
 * Valida estrutural e semanticamente a matriz do ENEM.
 *
 * Validação estrutural:
 * - Verifica campos obrigatórios;
 * - Verifica tipos de dados;
 * - Verifica a estrutura das áreas, competências e habilidades.
 *
 * Validação semântica:
 * - Presença das quatro áreas do conhecimento;
 * - Correspondência dos códigos das competências com suas áreas;
 * - Unicidade dos códigos das competências;
 * - Unicidade dos números das competências em cada área;
 * - Unicidade dos códigos das habilidades;
 * - Existência da competência referenciada por cada habilidade;
 * - Correspondência dos códigos das habilidades com suas áreas.
 *
 * Lança um erro caso encontre inconsistências.
 */
export function validateEnemMatrix(matrix: DeepReadonly<EnemMatrix>): void {
  // ==========================================================
  // VALIDAÇÃO ESTRUTURAL
  // ==========================================================

  const validatedMatrix = EnemMatrixSchema.parse(matrix);

  const errors: string[] = [];

  const competencyCodes = new Set<string>();
  const skillCodes = new Set<string>();

  // ==========================================================
  // ÁREAS DO CONHECIMENTO
  // ==========================================================

  for (const areaCode of REQUIRED_AREAS) {
    const area = validatedMatrix.areas[areaCode];

    if (!area) {
      errors.push(`Área "${areaCode}" não encontrada na matriz.`);
      continue;
    }

    const competenciesByNumber = new Set<number>();

    // ========================================================
    // COMPETÊNCIAS
    // ========================================================

    for (const competency of area.competencies) {
      if (!competency.code.startsWith(`${areaCode}_`)) {
        errors.push(
          `Competência "${competency.code}" possui código incompatível com a área "${areaCode}".`
        );
      }

      if (competencyCodes.has(competency.code)) {
        errors.push(
          `Código de competência duplicado: "${competency.code}".`
        );
      }

      competencyCodes.add(competency.code);

      if (competenciesByNumber.has(competency.number)) {
        errors.push(
          `Número de competência duplicado na área "${areaCode}": ${competency.number}.`
        );
      }

      competenciesByNumber.add(competency.number);
    }

    // ========================================================
    // HABILIDADES
    // ========================================================

    for (const skill of area.skills) {
      if (!skill.code.startsWith(`${areaCode}_`)) {
        errors.push(
          `Habilidade "${skill.code}" possui código incompatível com a área "${areaCode}".`
        );
      }

      if (skillCodes.has(skill.code)) {
        errors.push(
          `Código de habilidade duplicado: "${skill.code}".`
        );
      }

      skillCodes.add(skill.code);

      if (!competenciesByNumber.has(skill.competence)) {
        errors.push(
          `Habilidade "${skill.code}" referencia a competência ${skill.competence}, inexistente na área "${areaCode}".`
        );
      }
    }
  }

  // ==========================================================
  // RESULTADO
  // ==========================================================

  if (errors.length > 0) {
    throw new Error(
      [
        "Foram encontradas inconsistências na matriz do ENEM:",
        ...errors.map((error) => `- ${error}`),
      ].join("\n")
    );
  }
}
