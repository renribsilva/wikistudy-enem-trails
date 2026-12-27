import { linguagensTrails } from "./data/lc/index.js";

import type {
  EnemAreaCode,
  LearningTrail,
  LearningModule,
  LearningUnit,
  LearningActivity,
} from "../types/index.js";

// ============================================================
// DADOS
// ============================================================

export const trails: LearningTrail[] = [
  ...linguagensTrails,
];

// ============================================================
// TRILHAS
// ============================================================

export function getTrails(): LearningTrail[] {
  return trails;
}

export function getTrailById(
  id: string
): LearningTrail | undefined {
  return trails.find((trail) => trail.id === id);
}

export function getTrailsByArea(
  area: EnemAreaCode
): LearningTrail[] {
  return trails.filter((trail) => trail.area === area);
}

export function getTrailsByCompetence(
  area: EnemAreaCode,
  competence: number
): LearningTrail[] {
  return trails.filter(
    (trail) =>
      trail.area === area &&
      trail.competencies.includes(competence)
  );
}

export function getTrailsBySkill(
  skillCode: string
): LearningTrail[] {
  return trails.filter((trail) =>
    trail.skills.includes(skillCode)
  );
}

// ============================================================
// MÓDULOS
// ============================================================

export function getModules(): LearningModule[] {
  return trails.flatMap((trail) => trail.modules);
}

export function getModulesByTrail(
  trailId: string
): LearningModule[] {
  return getTrailById(trailId)?.modules ?? [];
}

export function getModuleById(
  id: string
): LearningModule | undefined {
  return getModules().find((module) => module.id === id);
}

export function getModuleBySkill(
  skillCode: string
): LearningModule | undefined {
  return getModules().find((module) => module.skills.includes(skillCode));
}

// ============================================================
// UNIDADES
// ============================================================

export function getUnits(): LearningUnit[] {
  return getModules().flatMap((module) => module.units);
}

export function getUnitsByModule(
  moduleId: string
): LearningUnit[] {
  return getModuleById(moduleId)?.units ?? [];
}

export function getUnitById(
  id: string
): LearningUnit | undefined {
  return getUnits().find((unit) => unit.id === id);
}

// ============================================================
// ATIVIDADES
// ============================================================

export function getActivities(): LearningActivity[] {
  return getUnits().flatMap((unit) => unit.activities);
}

export function getActivitiesByUnit(
  unitId: string
): LearningActivity[] {
  return getUnitById(unitId)?.activities ?? [];
}

export function getActivityById(
  id: string
): LearningActivity | undefined {
  return getActivities().find((activity) => activity.id === id);
}
