import { linguagensTrails } from "./data/lc/index.js";
// ============================================================
// IMUTABILIDADE
// ============================================================
/**
 * Congela recursivamente um objeto e todos os seus elementos.
 *
 * A proteção é aplicada em tempo de execução e também considera
 * referências circulares.
 */
function deepFreeze(value, seen = new WeakSet()) {
    if (value === null || typeof value !== "object") {
        return value;
    }
    const object = value;
    if (seen.has(object)) {
        return value;
    }
    seen.add(object);
    for (const key of Reflect.ownKeys(object)) {
        deepFreeze(Reflect.get(object, key), seen);
    }
    Object.freeze(object);
    return value;
}
// ============================================================
// DADOS
// ============================================================
export const trails = deepFreeze([...linguagensTrails]);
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
//# sourceMappingURL=index.js.map