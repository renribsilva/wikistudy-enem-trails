import type {
  Concept,
  Module,
  Theme,
  ThematicUnit,
  ThematicUnitTopic,
} from "../schemas/index.js";

import {
  ModuleSchema,
  ThemeSchema,
  ThematicUnitSchema,
  ThematicUnitTopicSchema,
} from "../schemas/index.js";

import { getSkillByCode } from "../matrix/index.js";

import {
  linguagensModule,
  linguagensThemes,
  linguagensThematicUnits,
  linguagensThematicUnitTopics,
} from "../learning-content/index.js";

function validateUniqueIds(
  records: { id: string }[],
  ids: Set<string>
): void {
  for (const record of records) {
    if (ids.has(record.id)) {
      throw new Error(`Identificador duplicado: "${record.id}".`);
    }

    ids.add(record.id);
  }
}

function validateUniqueOrders<
  T extends { order: number }
>(
  records: T[],
  parentId: (record: T) => string
): void {
  const orders = new Map<string, Set<number>>();

  for (const record of records) {
    const parent = parentId(record);

    if (!orders.has(parent)) {
      orders.set(parent, new Set());
    }

    const parentOrders = orders.get(parent)!;

    if (parentOrders.has(record.order)) {
      throw new Error(
        `Ordem duplicada "${record.order}" no agrupamento "${parent}".`
      );
    }

    parentOrders.add(record.order);
  }
}

export function validateLearningContent(
  concepts: Concept[]
): void {
  const modules: Module[] = [linguagensModule];
  const themes: Theme[] = linguagensThemes;
  const thematicUnits: ThematicUnit[] =
    linguagensThematicUnits;
  const thematicUnitTopics: ThematicUnitTopic[] =
    linguagensThematicUnitTopics;

  const ids = new Set<string>();

  // ==========================================================
  // SCHEMAS E IDENTIFICADORES
  // ==========================================================

  for (const concept of concepts) {
    validateUniqueIds([concept], ids);
  }

  for (const module of modules) {
    ModuleSchema.parse(module);
    validateUniqueIds([module], ids);
  }

  for (const theme of themes) {
    ThemeSchema.parse(theme);
    validateUniqueIds([theme], ids);
  }

  for (const unit of thematicUnits) {
    ThematicUnitSchema.parse(unit);
    validateUniqueIds([unit], ids);
  }

  for (const topic of thematicUnitTopics) {
    ThematicUnitTopicSchema.parse(topic);
    validateUniqueIds([topic], ids);
  }

  // ==========================================================
  // REFERÊNCIAS
  // ==========================================================

  const conceptIds = new Set(
    concepts.map((concept) => concept.id)
  );

  const moduleIds = new Set(
    modules.map((module) => module.id)
  );

  const themeIds = new Set(
    themes.map((theme) => theme.id)
  );

  const thematicUnitIds = new Set(
    thematicUnits.map((unit) => unit.id)
  );

  for (const theme of themes) {
    if (!moduleIds.has(theme.moduleId)) {
      throw new Error(
        `Módulo inexistente no tema "${theme.id}": "${theme.moduleId}".`
      );
    }

    const prerequisites = new Set<string>();

    for (const conceptId of theme.prerequisiteConceptIds) {
      if (!conceptIds.has(conceptId)) {
        throw new Error(
          `Conceito pré-requisito inexistente no tema "${theme.id}": "${conceptId}".`
        );
      }

      if (prerequisites.has(conceptId)) {
        throw new Error(
          `Conceito pré-requisito duplicado no tema "${theme.id}": "${conceptId}".`
        );
      }

      prerequisites.add(conceptId);
    }
  }

  for (const unit of thematicUnits) {
    if (!themeIds.has(unit.themeId)) {
      throw new Error(
        `Tema inexistente na unidade temática "${unit.id}": "${unit.themeId}".`
      );
    }
  }

  for (const topic of thematicUnitTopics) {
    if (!thematicUnitIds.has(topic.thematicUnitId)) {
      throw new Error(
        `Unidade temática inexistente no tópico "${topic.id}": "${topic.thematicUnitId}".`
      );
    }

    const skills = new Set<string>();

    for (const skill of topic.skills) {
      if (!getSkillByCode(skill)) {
        throw new Error(
          `Habilidade inexistente no tópico "${topic.id}": "${skill}".`
        );
      }

      if (skills.has(skill)) {
        throw new Error(
          `Habilidade duplicada no tópico "${topic.id}": "${skill}".`
        );
      }

      skills.add(skill);
    }
  }

  // ==========================================================
  // ORDENAÇÃO
  // ==========================================================

  validateUniqueOrders(
    modules,
    () => "modules"
  );

  validateUniqueOrders(
    themes,
    (theme) => theme.moduleId
  );

  validateUniqueOrders(
    thematicUnits,
    (unit) => unit.themeId
  );

  validateUniqueOrders(
    thematicUnitTopics,
    (topic) => topic.thematicUnitId
  );
}
