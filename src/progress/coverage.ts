import { getSkillByCode, getSkillsByCompetence } from "../matrix/index.js";
import type { ThematicUnitTopic } from "../schemas/index.js";
import type { EnemAreaCode } from "../types/index.js";

export type SkillCoverage = {
  skill: string;
  done: number;
  total: number;
  /** De 0 a 1. É `null` enquanto o mapeamento não estiver completo. */
  ratio: number | null;
};

export type CompetencyCoverage = {
  /** Média das habilidades. É `null` se alguma delas não tiver porcentagem. */
  ratio: number | null;
  skills: SkillCoverage[];
};

export function computeSkillCoverage(
  topics: readonly ThematicUnitTopic[],
  mapped: readonly string[],
  skill: string,
  doneIds: readonly string[]
): SkillCoverage {
  const done = new Set(doneIds);
  const related = topics.filter((topic) => topic.skills.includes(skill));
  const count = related.filter((topic) => done.has(topic.id)).length;
  const total = related.length;

  return {
    skill,
    done: count,
    total,
    ratio: mapped.includes(skill) && total > 0 ? count / total : null,
  };
}

/** Retorna `undefined` quando a competência não existe. */
export function computeCompetencyCoverage(
  topics: readonly ThematicUnitTopic[],
  mapped: readonly string[],
  area: EnemAreaCode,
  competence: number,
  doneIds: readonly string[]
): CompetencyCoverage | undefined {
  const skills = getSkillsByCompetence(area, competence).map((skill) =>
    computeSkillCoverage(topics, mapped, skill.code, doneIds)
  );

  if (skills.length === 0) return undefined;

  let sum = 0;

  for (const { ratio } of skills) {
    if (ratio === null) return { ratio: null, skills };
    sum += ratio;
  }

  return { ratio: sum / skills.length, skills };
}

export function isSkill(code: string): boolean {
  return getSkillByCode(code) !== undefined;
}
