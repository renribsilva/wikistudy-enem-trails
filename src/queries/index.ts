import { linguagensConcepts } from "../concepts/lc.js";
import { getAreas, getSkills, getSkillsByCompetence } from "../matrix/index.js";
import type { Concept } from "../schemas/concepts/index.js";
import type { Topic } from "../schemas/topics/index.js";
import { lcTopics } from "../topics/index.js";
import type { EnemAreaCode } from "../types/index.js";

export type ConceptWithTopics = {
  concept: Concept;
  /** Apenas os tópicos do conceito que atendem à consulta. */
  topics: Topic[];
};

// Ao criar uma área, registre aqui os conceitos dela.
const conceptsByArea: Partial<Record<EnemAreaCode, readonly Concept[]>> = {
  LC: linguagensConcepts,
};

/** Sem `area`, retorna os conceitos de todas as áreas. */
export function getConcepts(area?: EnemAreaCode): readonly Concept[] {
  if (area === undefined) return Object.values(conceptsByArea).flat();

  return Object.hasOwn(conceptsByArea, area) ? conceptsByArea[area]! : [];
}

/** Sem `area`, retorna os tópicos de todas as áreas. */
export function getTopics(area?: EnemAreaCode): readonly Topic[] {
  return getConcepts(area).flatMap((concept) => lcTopics[concept.id] ?? []);
}

export function getConceptById(id: string): Concept | undefined {
  return getConcepts().find((concept) => concept.id === id);
}

export function getTopicsByConcept(conceptId: string): readonly Topic[] {
  return getConceptById(conceptId) ? (lcTopics[conceptId] ?? []) : [];
}

export function getTopicById(id: string): Topic | undefined {
  return getTopics().find((topic) => topic.id === id);
}

/** Conceito ao qual o tópico pertence. */
export function getConceptByTopic(topicId: string): Concept | undefined {
  return getConcepts().find((concept) =>
    lcTopics[concept.id]?.some((topic) => topic.id === topicId)
  );
}

function filterConcepts(skills: ReadonlySet<string>): ConceptWithTopics[] {
  return getConcepts().flatMap((concept) => {
    const topics = (lcTopics[concept.id] ?? []).filter((topic) =>
      topic.skills.some((skill) => skills.has(skill))
    );

    return topics.length > 0 ? [{ concept, topics }] : [];
  });
}

/** Conceitos com pelo menos um tópico ligado à habilidade. */
export function getConceptsBySkill(skillCode: string): ConceptWithTopics[] {
  return filterConcepts(new Set([skillCode]));
}

/** Conceitos com pelo menos um tópico ligado à competência do ENEM. */
export function getConceptsByCompetency(
  area: EnemAreaCode,
  competence: number
): ConceptWithTopics[] {
  return filterConcepts(
    new Set(getSkillsByCompetence(area, competence).map((skill) => skill.code))
  );
}

/** Habilidades desenvolvidas pelo conceito, na ordem da matriz. */
export function getSkillsByConcept(conceptId: string) {
  const codes = new Set(
    getTopicsByConcept(conceptId).flatMap((topic) => topic.skills)
  );

  return getAreas()
    .flatMap((area) => getSkills(area.code))
    .filter((skill) => codes.has(skill.code));
}
