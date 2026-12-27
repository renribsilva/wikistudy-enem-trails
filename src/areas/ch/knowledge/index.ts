import identitiesData from "./identities.json" with { type: "json" };
import geographyData from "./geography.json" with { type: "json" };
import institutionsData from "./institutions.json" with { type: "json" };
import workData from "./work.json" with { type: "json" };
import citizenshipData from "./citizenship.json" with { type: "json" };
import environmentData from "./environment.json" with { type: "json" };

import type {
  KnowledgeCategory,
  KnowledgeTopic,
} from "../../../types/index.js";

import { getSkillByCode } from "../../../matrix/index.js";
import { KnowledgeCategorySchema } from "../../../schemas/knowledge/index.js";

// ============================================================
// DADOS
// ============================================================

export const identities: KnowledgeCategory =
  KnowledgeCategorySchema.parse(identitiesData);

export const geography: KnowledgeCategory =
  KnowledgeCategorySchema.parse(geographyData);

export const institutions: KnowledgeCategory =
  KnowledgeCategorySchema.parse(institutionsData);

export const work: KnowledgeCategory =
  KnowledgeCategorySchema.parse(workData);

export const citizenship: KnowledgeCategory =
  KnowledgeCategorySchema.parse(citizenshipData);

export const environment: KnowledgeCategory =
  KnowledgeCategorySchema.parse(environmentData);

export const knowledge = {
  identities,
  geography,
  institutions,
  work,
  citizenship,
  environment,
};

// ============================================================
// CATEGORIAS
// ============================================================

export function getKnowledgeCategories(): KnowledgeCategory[] {
  return Object.values(knowledge);
}

// ============================================================
// TÓPICOS
// ============================================================

export function getKnowledgeTopics(): KnowledgeTopic[] {
  return Object.values(knowledge).flatMap(
    (category) => category.topics
  );
}

export function getKnowledgeTopicById(
  id: string
): KnowledgeTopic | undefined {
  return getKnowledgeTopics().find((topic) => topic.id === id);
}

// ============================================================
// HABILIDADES
// ============================================================

/**
 * Retorna os tópicos associados a uma habilidade,
 * independentemente do tipo de associação.
 */
export function getKnowledgeTopicsBySkill(
  skillCode: string
): KnowledgeTopic[] {
  const skill = getSkillByCode(skillCode);

  if (!skill) return [];

  return getKnowledgeTopics().filter(
    (topic) =>
      topic.skills.direct.includes(skillCode) ||
      topic.skills.pedagogical.includes(skillCode)
  );
}

/**
 * Retorna as habilidades diretamente associadas a um tópico.
 */
export function getDirectKnowledgeSkills(topicId: string) {
  const topic = getKnowledgeTopicById(topicId);

  if (!topic) return [];

  return topic.skills.direct
    .map((code) => getSkillByCode(code))
    .filter((skill) => skill !== undefined);
}

/**
 * Retorna as habilidades pedagogicamente associadas a um tópico.
 */
export function getPedagogicalKnowledgeSkills(topicId: string) {
  const topic = getKnowledgeTopicById(topicId);

  if (!topic) return [];

  return topic.skills.pedagogical
    .map((code) => getSkillByCode(code))
    .filter((skill) => skill !== undefined);
}

/**
 * Retorna todas as habilidades associadas a um tópico.
 */
export function getKnowledgeSkills(topicId: string) {
  return [
    ...getDirectKnowledgeSkills(topicId),
    ...getPedagogicalKnowledgeSkills(topicId),
  ];
}
