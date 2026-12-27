import { linguagensTrails } from "./data/lc/index.js";

import type {
  EnemAreaCode,
  LearningTrail,
  LearningModule,
  LearningUnit,
} from "../types/index.js";

// ============================================================
// TIPOS
// ============================================================

type DeepReadonly<T> =
  T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends object
  ? {
    readonly [K in keyof T]: DeepReadonly<T[K]>;
  }
  : T;

export type ReadonlyLearningTrail =
  DeepReadonly<LearningTrail>;

export type ReadonlyLearningModule =
  DeepReadonly<LearningModule>;

export type ReadonlyLearningUnit =
  DeepReadonly<LearningUnit>;

// ============================================================
// IMUTABILIDADE
// ============================================================

/**
 * Congela recursivamente um objeto e todos os seus elementos.
 *
 * A proteção é aplicada em tempo de execução e também considera
 * referências circulares.
 */
function deepFreeze<T>(
  value: T,
  seen = new WeakSet<object>()
): DeepReadonly<T> {
  if (value === null || typeof value !== "object") {
    return value as DeepReadonly<T>;
  }

  const object = value as object;

  if (seen.has(object)) {
    return value as DeepReadonly<T>;
  }

  seen.add(object);

  for (const key of Reflect.ownKeys(object)) {
    deepFreeze(Reflect.get(object, key), seen);
  }

  Object.freeze(object);

  return value as DeepReadonly<T>;
}

// ============================================================
// DADOS
// ============================================================

export const trails: readonly ReadonlyLearningTrail[] =
  deepFreeze([...linguagensTrails]);

// ============================================================
// TRILHAS
// ============================================================

export function getTrails(): readonly ReadonlyLearningTrail[] {
  return trails;
}

export function getTrailById(
  id: string
): ReadonlyLearningTrail | undefined {
  return trails.find((trail) => trail.id === id);
}

export function getTrailsByArea(
  area: EnemAreaCode
): readonly ReadonlyLearningTrail[] {
  return trails.filter((trail) => trail.area === area);
}

export function getTrailsByCompetence(
  area: EnemAreaCode,
  competence: number
): readonly ReadonlyLearningTrail[] {
  return trails.filter(
    (trail) =>
      trail.area === area &&
      trail.competencies.includes(competence)
  );
}

export function getTrailsBySkill(
  skillCode: string
): readonly ReadonlyLearningTrail[] {
  return trails.filter((trail) =>
    trail.skills.includes(skillCode)
  );
}

// ============================================================
// MÓDULOS
// ============================================================

export function getModules(): readonly ReadonlyLearningModule[] {
  return trails.flatMap((trail) => trail.modules);
}

export function getModulesByTrail(
  trailId: string
): readonly ReadonlyLearningModule[] {
  return getTrailById(trailId)?.modules ?? [];
}

export function getModuleById(
  id: string
): ReadonlyLearningModule | undefined {
  return getModules().find((module) => module.id === id);
}

export function getModuleBySkill(
  skillCode: string
): ReadonlyLearningModule | undefined {
  return getModules().find((module) =>
    module.skills.includes(skillCode)
  );
}

// ============================================================
// UNIDADES
// ============================================================

export function getUnits(): readonly ReadonlyLearningUnit[] {
  return getModules().flatMap((module) => module.units);
}

export function getUnitsByModule(
  moduleId: string
): readonly ReadonlyLearningUnit[] {
  return getModuleById(moduleId)?.units ?? [];
}

export function getUnitById(
  id: string
): ReadonlyLearningUnit | undefined {
  return getUnits().find((unit) => unit.id === id);
}
