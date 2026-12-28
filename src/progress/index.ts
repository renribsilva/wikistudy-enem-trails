import {
  getThemeById,
  getThemes,
  getThematicUnitTopicsByTheme,
} from "../queries/index.js";

import type { EnemAreaCode } from "../types/index.js";

import {
  computeCompetencyCoverage,
  computeSkillCoverage,
  isSkill,
} from "./coverage.js";

import { mappedSkills } from "./mappedSkills.js";

export type {
  SkillCoverage,
  CompetencyCoverage,
} from "./coverage.js";

// ============================================================
// COBERTURA DE HABILIDADES
// ============================================================

/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(
  skill: string,
  doneIds: readonly string[]
) {
  if (!isSkill(skill)) return undefined;

  const topics = getThemes().flatMap((theme) =>
    getThematicUnitTopicsByTheme(theme.id)
  );

  return computeSkillCoverage(topics, mappedSkills, skill, doneIds);
}

/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(
  area: EnemAreaCode,
  competence: number,
  doneIds: readonly string[]
) {
  const topics = getThemes().flatMap((theme) =>
    getThematicUnitTopicsByTheme(theme.id)
  );

  return computeCompetencyCoverage(
    topics,
    mappedSkills,
    area,
    competence,
    doneIds
  );
}

// ============================================================
// COBERTURA DE TEMAS
// ============================================================

export type ThemeCoverage = {
  themeId: string;
  done: number;
  total: number;
  /** De 0 a 1. É `null` quando o tema não tem tópicos. */
  ratio: number | null;
};

/** Retorna `undefined` quando o tema não existe. */
export function getThemeCoverage(
  themeId: string,
  doneIds: readonly string[]
): ThemeCoverage | undefined {
  if (!getThemeById(themeId)) return undefined;

  const done = new Set(doneIds);
  const topics = getThematicUnitTopicsByTheme(themeId);

  const count = topics.filter((topic) => done.has(topic.id)).length;
  const total = topics.length;

  return {
    themeId,
    done: count,
    total,
    ratio: total > 0 ? count / total : null,
  };
}
