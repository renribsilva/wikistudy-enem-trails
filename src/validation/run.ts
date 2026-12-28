import {
  linguaPortuguesaThematicUnitTopics,
} from "../learning-content/lc/index.js";

import { enemMatrix, getSkills } from "../matrix/index.js";
import { mappedSkills } from "../progress/mappedSkills.js";

import { validateEnemMatrix } from "./matrix.js";
import { validateLearningContent } from "./learning-content.js";

// ============================================================
// VALIDAÇÃO GLOBAL
// ============================================================

/**
 * Valida a matriz do ENEM e toda a estrutura de learning content.
 *
 * Reprova erros estruturais e referências inexistentes.
 * Conteúdo ainda não escrito não é erro.
 */
export function validateAllData(): void {
  validateEnemMatrix(enemMatrix);

  // ==========================================================
  // LEARNING CONTENT
  // ==========================================================

  validateLearningContent();

  // ==========================================================
  // HABILIDADES MAPEADAS
  // ==========================================================

  const developed = new Set(
    linguaPortuguesaThematicUnitTopics.flatMap(
      (topic) => topic.skills
    )
  );

  for (const skill of mappedSkills) {
    if (!developed.has(skill)) {
      throw new Error(
        `Habilidade marcada como completa, mas sem tópicos: "${skill}".`
      );
    }
  }
}

// ============================================================
// LACUNAS DE CONTEÚDO
// ============================================================

/** Lista o que ainda falta escrever. Não são erros. */
export function getGaps() {
  const developed = new Set(
    linguaPortuguesaThematicUnitTopics.flatMap(
      (topic) => topic.skills
    )
  );

  const skills = getSkills("LC").map(
    (skill) => skill.code
  );

  return {
    skillsWithoutTopics: skills.filter(
      (code) => !developed.has(code)
    ),

    incompleteSkills: skills.filter(
      (code) =>
        developed.has(code) &&
        !mappedSkills.includes(code)
    ),
  };
}
