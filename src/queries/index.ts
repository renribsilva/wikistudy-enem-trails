import { linguagensConcepts } from "../concepts/lc.js";
import { getSkillsByCompetence } from "../matrix/index.js";
import type { Concept } from "../schemas/concepts/index.js";
import type { Topic } from "../schemas/topics/index.js";
import { lcTopics } from "../topics/index.js";
import type { EnemAreaCode } from "../types/index.js";

export type ConceptWithTopics = {
  concept: Concept;
  /** Apenas os tópicos do conceito que desenvolvem a competência. */
  topics: Topic[];
};

/**
 * Conceitos com pelo menos um tópico ligado a uma habilidade da competência.
 * Retorna uma lista vazia quando a competência não existe ou não há conteúdo.
 */
export function getConceptsByCompetency(
  area: EnemAreaCode,
  competence: number
): ConceptWithTopics[] {
  const skills = new Set(
    getSkillsByCompetence(area, competence).map((skill) => skill.code)
  );

  return linguagensConcepts.flatMap((concept) => {
    const topics = (lcTopics[concept.id] ?? []).filter((topic) =>
      topic.skills.some((skill) => skills.has(skill))
    );

    return topics.length > 0 ? [{ concept, topics }] : [];
  });
}
