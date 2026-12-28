import {
  conceptOfLanguagesModule,
  linguaPortuguesaModule,
  conceptsOfLanguages,
  linguaPortuguesaThemes,
  linguagensThematicUnits,
  signosThematicUnits,
  usosDaLinguaThematicUnits,
  sistemaDeSignosThematicUnitTopics,
  linguaPortuguesaThematicUnitTopics,
} from "../learning-content/lc/index.js";

import type {
  Module,
  Theme,
  ThematicUnit,
  ThematicUnitTopic,
} from "../schemas/index.js";

// ============================================================
// DADOS CONSOLIDADOS
// ============================================================

const modules: readonly Module[] = [
  conceptOfLanguagesModule,
  linguaPortuguesaModule,
];

const themes: readonly Theme[] = [
  ...conceptsOfLanguages,
  ...linguaPortuguesaThemes,
];

const thematicUnits: readonly ThematicUnit[] = [
  ...linguagensThematicUnits,
  ...signosThematicUnits,
  ...usosDaLinguaThematicUnits,
];

const thematicUnitTopics: readonly ThematicUnitTopic[] = [
  ...sistemaDeSignosThematicUnitTopics,
  ...linguaPortuguesaThematicUnitTopics,
];

// ============================================================
// MÓDULOS
// ============================================================

export function getModules(): readonly Module[] {
  return modules;
}

export function getModuleById(id: string): Module | undefined {
  return modules.find((module) => module.id === id);
}

// ============================================================
// TEMAS
// ============================================================

export function getThemes(): readonly Theme[] {
  return themes;
}

export function getThemeById(id: string): Theme | undefined {
  return themes.find((theme) => theme.id === id);
}

export function getThemesByModule(
  moduleId: string
): readonly Theme[] {
  return getModuleById(moduleId)
    ? themes.filter((theme) => theme.moduleId === moduleId)
    : [];
}

// ============================================================
// UNIDADES TEMÁTICAS
// ============================================================

export function getThematicUnits(): readonly ThematicUnit[] {
  return thematicUnits;
}

export function getThematicUnitById(
  id: string
): ThematicUnit | undefined {
  return thematicUnits.find((unit) => unit.id === id);
}

export function getThematicUnitsByTheme(
  themeId: string
): readonly ThematicUnit[] {
  return getThemeById(themeId)
    ? thematicUnits.filter((unit) => unit.themeId === themeId)
    : [];
}

// ============================================================
// TÓPICOS DAS UNIDADES TEMÁTICAS
// ============================================================

export function getThematicUnitTopics(): readonly ThematicUnitTopic[] {
  return thematicUnitTopics;
}

export function getThematicUnitTopicById(
  id: string
): ThematicUnitTopic | undefined {
  return thematicUnitTopics.find((topic) => topic.id === id);
}

export function getThematicUnitTopicsByUnit(
  thematicUnitId: string
): readonly ThematicUnitTopic[] {
  return getThematicUnitById(thematicUnitId)
    ? thematicUnitTopics.filter(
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

  return thematicUnitTopics.filter((topic) =>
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
