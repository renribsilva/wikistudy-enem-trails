import { LearningTrailSchema } from "../schemas/index.js";

import type { LearningTrail } from "../types/index.js";

import { getCompetencies } from "../matrix/competencies/index.js";
import { getSkillByCode } from "../matrix/skills/index.js";

/**
 * Valida estrutural e semanticamente uma trilha de aprendizagem.
 *
 * Validação estrutural:
 * - Verifica campos obrigatórios;
 * - Verifica tipos de dados;
 * - Verifica formatos e estruturas aninhadas.
 *
 * Validação semântica:
 * - Verifica a existência das competências;
 * - Verifica a existência das habilidades;
 * - Verifica a compatibilidade das habilidades com a área;
 * - Verifica a compatibilidade das habilidades com as competências.
 *
 * Lança um erro caso encontre inconsistências.
 */
export function validateLearningTrail(
  trail: LearningTrail
): void {
  // ==========================================================
  // VALIDAÇÃO ESTRUTURAL
  // ==========================================================

  const validatedTrail = LearningTrailSchema.parse(trail);

  const errors: string[] = [];

  // ==========================================================
  // COMPETÊNCIAS
  // ==========================================================

  const validCompetencies = getCompetencies(validatedTrail.area);

  for (const competencyNumber of validatedTrail.competencies) {
    const exists = validCompetencies.some(
      (competency) => competency.number === competencyNumber
    );

    if (!exists) {
      errors.push(
        `Trilha "${validatedTrail.id}": competência ${competencyNumber} não encontrada na área "${validatedTrail.area}".`
      );
    }
  }

  const declaredCompetencies = new Set(
    validatedTrail.competencies
  );

  // ==========================================================
  // HABILIDADES
  // ==========================================================

  function validateSkills(
    skills: string[] | undefined,
    location: string
  ): void {
    if (!skills) return;

    for (const skillCode of skills) {
      const skill = getSkillByCode(skillCode);

      if (!skill) {
        errors.push(
          `${location}: habilidade "${skillCode}" não encontrada na matriz.`
        );

        continue;
      }

      if (!skillCode.startsWith(`${validatedTrail.area}_`)) {
        errors.push(
          `${location}: habilidade "${skillCode}" pertence a outra área. A trilha utiliza a área "${validatedTrail.area}".`
        );

        continue;
      }

      if (!declaredCompetencies.has(skill.competence)) {
        errors.push(
          `${location}: habilidade "${skillCode}" pertence à competência ${skill.competence}, que não está declarada na trilha "${validatedTrail.id}".`
        );
      }
    }
  }

  // ==========================================================
  // TRILHA
  // ==========================================================

  validateSkills(
    validatedTrail.skills,
    `Trilha "${validatedTrail.id}"`
  );

  // ==========================================================
  // MÓDULOS, UNIDADES E ATIVIDADES
  // ==========================================================

  for (const module of validatedTrail.modules) {
    validateSkills(
      module.skills,
      `Módulo "${module.id}"`
    );

    for (const unit of module.units) {
      for (const activity of unit.activities) {
        validateSkills(
          activity.skills,
          `Atividade "${activity.id}"`
        );

        // ====================================================
        // QUESTÕES
        // ====================================================

        for (const question of activity.questions ?? []) {
          validateSkills(
            question.skills,
            `Questão "${question.id}"`
          );
        }
      }
    }
  }

  // ==========================================================
  // RESULTADO
  // ==========================================================

  if (errors.length > 0) {
    throw new Error(
      [
        `Foram encontradas inconsistências na trilha "${validatedTrail.id}":`,
        ...errors.map((error) => `- ${error}`),
      ].join("\n")
    );
  }
}
