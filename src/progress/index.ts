import {
  getThemeById,
  getThemes,
  getThematicUnitById,
  getThematicUnitTopicsByTheme,
  getThematicUnitsByTheme,
} from "../queries/index.js";
import { conceptOfLanguagesModule } from "../learning-content/lc/index.js";

import type { EnemAreaCode } from "../types/index.js";
import type { ThematicUnit, ThematicUnitTopic } from "../schemas/index.js";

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

/** Idioma de língua estrangeira escolhido pelo estudante. */
export type ForeignLanguage = NonNullable<ThematicUnit["language"]>;

// Sem idioma informado, entra tudo. Com idioma, saem as unidades do outro.
function matchesLanguage(
  unit: ThematicUnit | undefined,
  language: ForeignLanguage | undefined
) {
  return !language || !unit?.language || unit.language === language;
}

function topicsFor(
  topics: readonly ThematicUnitTopic[],
  language: ForeignLanguage | undefined
) {
  return topics.filter((topic) =>
    matchesLanguage(getThematicUnitById(topic.thematicUnitId), language)
  );
}

function allTopics(language: ForeignLanguage | undefined) {
  return topicsFor(
    getThemes().flatMap((theme) => getThematicUnitTopicsByTheme(theme.id)),
    language
  );
}

// ============================================================
// COBERTURA DE HABILIDADES
// ============================================================

/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(
  skill: string,
  doneIds: readonly string[],
  language?: ForeignLanguage
) {
  if (!isSkill(skill)) return undefined;

  const topics = allTopics(language);

  return computeSkillCoverage(topics, mappedSkills, skill, doneIds);
}

/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(
  area: EnemAreaCode,
  competence: number,
  doneIds: readonly string[],
  language?: ForeignLanguage
) {
  const topics = allTopics(language);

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
  /** De 0 a 1. É `null` quando o tema não tem itens a concluir. */
  ratio: number | null;
};

/**
 * Nos temas de conceitos conta as unidades concluídas; nos demais, os tópicos.
 * Retorna `undefined` quando o tema não existe.
 */
export function getThemeCoverage(
  themeId: string,
  doneIds: readonly string[],
  language?: ForeignLanguage
): ThemeCoverage | undefined {
  const theme = getThemeById(themeId);

  if (!theme) return undefined;

  const done = new Set(doneIds);
  const items: readonly { id: string }[] =
    theme.moduleId === conceptOfLanguagesModule.id
      ? getThematicUnitsByTheme(themeId)
      : topicsFor(getThematicUnitTopicsByTheme(themeId), language);

  const count = items.filter((item) => done.has(item.id)).length;
  const total = items.length;

  return {
    themeId,
    done: count,
    total,
    ratio: total > 0 ? count / total : null,
  };
}

// ============================================================
// TEMPO DE ESTUDO
// ============================================================

export type StudyTimeFilter = {
  moduleId?: string;
  themeId?: string;
  thematicUnitId?: string;
  skill?: string;
  language?: ForeignLanguage;
};

/**
 * Soma, em minutos, o tempo mínimo dos tópicos que atendem a todos os filtros.
 * Cada tópico entra uma só vez. Sem filtros, é o tempo do curso todo.
 */
export function getStudyTime(filter: StudyTimeFilter = {}): number {
  const { moduleId, themeId, thematicUnitId, skill, language } = filter;

  return allTopics(language)
    .filter((topic) => {
      const unit = getThematicUnitById(topic.thematicUnitId);

      return (
        (!thematicUnitId || topic.thematicUnitId === thematicUnitId) &&
        (!themeId || unit?.themeId === themeId) &&
        (!moduleId || getThemeById(unit?.themeId ?? "")?.moduleId === moduleId) &&
        (!skill || topic.skills.includes(skill))
      );
    })
    .reduce((sum, topic) => sum + topic.minStudyMinutes, 0);
}
