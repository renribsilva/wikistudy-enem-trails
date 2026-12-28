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
