import { linguagensConcepts } from "../concepts/lc.js";
import { lcConceptTopics } from "../concept-topics/index.js";

import {
  linguagensModule,
  linguagensThemes,
  linguagensThematicUnits,
  linguagensThematicUnitTopics,
} from "../learning-content/index.js";

import type {
  Concept,
  ConceptTopic,
  Module,
  Theme,
  ThematicUnit,
  ThematicUnitTopic,
} from "../schemas/index.js";

// ============================================================
// CONCEITOS
// ============================================================

/** Conceitos cadastrados. */
export function getConcepts(): readonly Concept[] {
  return linguagensConcepts;
}

export function getConceptById(id: string): Concept | undefined {
  return getConcepts().find((concept) => concept.id === id);
}

/** Tópicos de conceitos. */
export function getConceptTopics(): readonly ConceptTopic[] {
  return Object.values(lcConceptTopics).flat();
}

export function getConceptTopicsByConcept(
  conceptId: string
): readonly ConceptTopic[] {
  return getConceptById(conceptId)
    ? lcConceptTopics[conceptId] ?? []
    : [];
}

export function getConceptTopicById(
  id: string
): ConceptTopic | undefined {
  return getConceptTopics().find((topic) => topic.id === id);
}

export function getConceptByTopic(
  topicId: string
): Concept | undefined {
  const topic = getConceptTopicById(topicId);

  return topic ? getConceptById(topic.conceptId) : undefined;
}

// ============================================================
// MÓDULOS
// ============================================================

export function getModules(): readonly Module[] {
  return [linguagensModule];
}

export function getModuleById(id: string): Module | undefined {
  return getModules().find((module) => module.id === id);
}

// ============================================================
// TEMAS
// ============================================================

export function getThemes(): readonly Theme[] {
  return linguagensThemes;
}

export function getThemeById(id: string): Theme | undefined {
  return getThemes().find((theme) => theme.id === id);
}

export function getThemesByModule(
  moduleId: string
): readonly Theme[] {
  return getModuleById(moduleId)
    ? getThemes().filter((theme) => theme.moduleId === moduleId)
    : [];
}

// ============================================================
// UNIDADES TEMÁTICAS
// ============================================================

export function getThematicUnits(): readonly ThematicUnit[] {
  return linguagensThematicUnits;
}

export function getThematicUnitById(
  id: string
): ThematicUnit | undefined {
  return getThematicUnits().find((unit) => unit.id === id);
}

export function getThematicUnitsByTheme(
  themeId: string
): readonly ThematicUnit[] {
  return getThemeById(themeId)
    ? getThematicUnits().filter((unit) => unit.themeId === themeId)
    : [];
}

// ============================================================
// TÓPICOS DAS UNIDADES TEMÁTICAS
// ============================================================

export function getThematicUnitTopics(): readonly ThematicUnitTopic[] {
  return linguagensThematicUnitTopics;
}

export function getThematicUnitTopicById(
  id: string
): ThematicUnitTopic | undefined {
  return getThematicUnitTopics().find((topic) => topic.id === id);
}

export function getThematicUnitTopicsByUnit(
  thematicUnitId: string
): readonly ThematicUnitTopic[] {
  return getThematicUnitById(thematicUnitId)
    ? getThematicUnitTopics().filter(
      (topic) => topic.thematicUnitId === thematicUnitId
    )
    : [];
}

/** Todos os tópicos das unidades temáticas de um tema. */
export function getThematicUnitTopicsByTheme(
  themeId: string
): readonly ThematicUnitTopic[] {
  const unitIds = new Set(
    getThematicUnitsByTheme(themeId).map((unit) => unit.id)
  );

  return getThematicUnitTopics().filter((topic) =>
    unitIds.has(topic.thematicUnitId)
  );
}

/** Tema ao qual pertence um tópico de unidade temática. */
export function getThemeByThematicUnitTopic(
  topicId: string
): Theme | undefined {
  const topic = getThematicUnitTopicById(topicId);

  if (!topic) return undefined;

  const unit = getThematicUnitById(topic.thematicUnitId);

  return unit ? getThemeById(unit.themeId) : undefined;
}
