import {
  ModuleSchema,
  ThemeSchema,
  ThematicUnitSchema,
  ThematicUnitTopicSchema,
} from "../schemas/index.js";

import { getSkillByCode } from "../matrix/index.js";

import {
  lcModules,
  lcThemes,
  lcThematicUnits,
  lcThematicUnitTopics,
} from "../learning-content/lc/all.js";
import { conceptOfLanguagesModule } from "../learning-content/lc/index.js";

function validateUniqueIds(
  records: readonly { id: string }[],
  ids: Set<string>
): void {
  for (const record of records) {
    if (ids.has(record.id)) {
      throw new Error(`Identificador duplicado: "${record.id}".`);
    }

    ids.add(record.id);
  }
}

function validateUniqueOrders<T extends { order: number }>(
  records: readonly T[],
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

export function validateLearningContent(): void {
  const modules = lcModules;
  const themes = lcThemes;
  const thematicUnits = lcThematicUnits;
  const thematicUnitTopics = lcThematicUnitTopics;

  const ids = new Set<string>();

  // ==========================================================
  // SCHEMAS E IDENTIFICADORES
  // ==========================================================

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
  }

  for (const unit of thematicUnits) {
    if (!themeIds.has(unit.themeId)) {
      throw new Error(
        `Tema inexistente na unidade temática "${unit.id}": "${unit.themeId}".`
      );
    }
  }

  const conceptThemeIds = new Set(
    themes
      .filter((theme) => theme.moduleId === conceptOfLanguagesModule.id)
      .map((theme) => theme.id)
  );

  const conceptUnitIds = new Set(
    thematicUnits
      .filter((unit) => conceptThemeIds.has(unit.themeId))
      .map((unit) => unit.id)
  );

  for (const unit of thematicUnits) {
    const required = new Set<string>();

    for (const id of unit.prerequisiteUnitIds ?? []) {
      if (!conceptUnitIds.has(id) || id === unit.id) {
        throw new Error(
          `Pré-requisito inválido na unidade temática "${unit.id}": "${id}" não é uma unidade de conceitos.`
        );
      }

      if (required.has(id)) {
        throw new Error(
          `Pré-requisito duplicado na unidade temática "${unit.id}": "${id}".`
        );
      }

      required.add(id);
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
  // TEMPO DOS PRÉ-REQUISITOS
  // ==========================================================

  for (const unit of thematicUnits) {
    if (conceptUnitIds.has(unit.id) !== (unit.minStudyMinutes !== undefined)) {
      throw new Error(
        `"minStudyMinutes" deve existir só nas unidades de conceitos: "${unit.id}".`
      );
    }
  }

  // ==========================================================
  // ORDENAÇÃO
  // ==========================================================

  validateUniqueOrders(modules, () => "modules");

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
