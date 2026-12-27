import { linguagensTrails } from "./data/lc/index.js";
// ============================================================
// DADOS
// ============================================================
export const trails = [
    ...linguagensTrails,
];
// ============================================================
// TRILHAS
// ============================================================
export function getTrails() {
    return trails;
}
export function getTrailById(id) {
    return trails.find((trail) => trail.id === id);
}
export function getTrailsByArea(area) {
    return trails.filter((trail) => trail.area === area);
}
export function getTrailsByCompetence(area, competence) {
    return trails.filter((trail) => trail.area === area &&
        trail.competencies.includes(competence));
}
export function getTrailsBySkill(skillCode) {
    return trails.filter((trail) => trail.skills.includes(skillCode));
}
// ============================================================
// MÓDULOS
// ============================================================
export function getModules() {
    return trails.flatMap((trail) => trail.modules);
}
export function getModulesByTrail(trailId) {
    return getTrailById(trailId)?.modules ?? [];
}
export function getModuleById(id) {
    return getModules().find((module) => module.id === id);
}
export function getModuleBySkill(skillCode) {
    return getModules().find((module) => module.skills.includes(skillCode));
}
// ============================================================
// UNIDADES
// ============================================================
export function getUnits() {
    return getModules().flatMap((module) => module.units);
}
export function getUnitsByModule(moduleId) {
    return getModuleById(moduleId)?.units ?? [];
}
export function getUnitById(id) {
    return getUnits().find((unit) => unit.id === id);
}
// ============================================================
// ATIVIDADES
// ============================================================
export function getActivities() {
    return getUnits().flatMap((unit) => unit.activities);
}
export function getActivitiesByUnit(unitId) {
    return getUnitById(unitId)?.activities ?? [];
}
export function getActivityById(id) {
    return getActivities().find((activity) => activity.id === id);
}
//# sourceMappingURL=index.js.map