import { LearningTrailSchema } from "../schemas/index.js";

import type { ReadonlyLearningTrail } from "../trails/index.js";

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
 * - Verifica a compatibilidade das habilidades com as competências;
 * - Verifica se as habilidades dos módulos estão declaradas na trilha.
 *
 * Lança um erro caso encontre inconsistências.
 */
export function validateLearningTrail(
  trail: ReadonlyLearningTrail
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

  const declaredTrailSkills = new Set(
    validatedTrail.skills
  );

  // ==========================================================
  // HABILIDADES
  // ==========================================================

  function validateSkills(
    skills: readonly string[] | undefined,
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
  // MÓDULOS
  // ==========================================================

  for (const module of validatedTrail.modules) {
    validateSkills(
      module.skills,
      `Módulo "${module.id}"`
    );

    for (const skillCode of module.skills) {
      if (!declaredTrailSkills.has(skillCode)) {
        errors.push(
          `Módulo "${module.id}": habilidade "${skillCode}" não está declarada na trilha "${validatedTrail.id}".`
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
        `Foram encontradas inconsistências na trilha "${validatedTrail.id}":`,
        ...errors.map((error) => `- ${error}`),
      ].join("\n")
    );
  }
}
