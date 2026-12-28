import { getConceptById, getTopicsByConcept } from "../queries/index.js";
import { lcTopics } from "../topics/index.js";
import type { EnemAreaCode } from "../types/index.js";
import {
  computeCompetencyCoverage,
  computeSkillCoverage,
  isSkill,
} from "./coverage.js";
import { mappedSkills } from "./mappedSkills.js";

export type { SkillCoverage, CompetencyCoverage } from "./coverage.js";

const allTopics = () => Object.values(lcTopics).flat();

/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(skill: string, doneIds: readonly string[]) {
  if (!isSkill(skill)) return undefined;

  return computeSkillCoverage(allTopics(), mappedSkills, skill, doneIds);
}

/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(
  area: EnemAreaCode,
  competence: number,
  doneIds: readonly string[]
) {
  return computeCompetencyCoverage(
    allTopics(),
    mappedSkills,
    area,
    competence,
    doneIds
  );
}

export type ConceptCoverage = {
  conceptId: string;
  done: number;
  total: number;
  /** De 0 a 1. É `null` quando o conceito não tem tópicos. */
  ratio: number | null;
};

/** Retorna `undefined` quando o conceito não existe. */
export function getConceptCoverage(
  conceptId: string,
  doneIds: readonly string[]
): ConceptCoverage | undefined {
  if (!getConceptById(conceptId)) return undefined;

  const done = new Set(doneIds);
  const topics = getTopicsByConcept(conceptId);
  const count = topics.filter((topic) => done.has(topic.id)).length;
  const total = topics.length;

  return {
    conceptId,
    done: count,
    total,
    ratio: total > 0 ? count / total : null,
  };
}
