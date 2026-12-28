import { lcModules as modules, lcThemes as themes, lcThematicUnits as thematicUnits, lcThematicUnitTopics as thematicUnitTopics, } from "../learning-content/lc/all.js";
// ============================================================
// MÓDULOS
// ============================================================
export function getModules() {
    return modules;
}
export function getModuleById(id) {
    return modules.find((module) => module.id === id);
}
// ============================================================
// TEMAS
// ============================================================
export function getThemes() {
    return themes;
}
export function getThemeById(id) {
    return themes.find((theme) => theme.id === id);
}
export function getThemesByModule(moduleId) {
    return getModuleById(moduleId)
        ? themes.filter((theme) => theme.moduleId === moduleId)
        : [];
}
// ============================================================
// UNIDADES TEMÁTICAS
// ============================================================
export function getThematicUnits() {
    return thematicUnits;
}
export function getThematicUnitById(id) {
    return thematicUnits.find((unit) => unit.id === id);
}
export function getThematicUnitsByTheme(themeId) {
    return getThemeById(themeId)
        ? thematicUnits.filter((unit) => unit.themeId === themeId)
        : [];
}
// ============================================================
// TÓPICOS DAS UNIDADES TEMÁTICAS
// ============================================================
export function getThematicUnitTopics() {
    return thematicUnitTopics;
}
export function getThematicUnitTopicById(id) {
    return thematicUnitTopics.find((topic) => topic.id === id);
}
export function getThematicUnitTopicsByUnit(thematicUnitId) {
    return getThematicUnitById(thematicUnitId)
        ? thematicUnitTopics.filter((topic) => topic.thematicUnitId === thematicUnitId)
        : [];
}
/** Todos os tópicos das unidades temáticas de um tema. */
export function getThematicUnitTopicsByTheme(themeId) {
    const unitIds = new Set(getThematicUnitsByTheme(themeId).map((unit) => unit.id));
    return thematicUnitTopics.filter((topic) => unitIds.has(topic.thematicUnitId));
}
/** Tema ao qual pertence um tópico de unidade temática. */
export function getThemeByThematicUnitTopic(topicId) {
    const topic = getThematicUnitTopicById(topicId);
    if (!topic)
        return undefined;
    const unit = getThematicUnitById(topic.thematicUnitId);
    return unit ? getThemeById(unit.themeId) : undefined;
}
// ============================================================
// PRÉ-REQUISITOS
// ============================================================
/** Unidades de conceitos que devem ser vistas antes da unidade. */
export function getPrerequisiteUnits(thematicUnitId) {
    const ids = getThematicUnitById(thematicUnitId)?.prerequisiteUnitIds ?? [];
    return ids.flatMap((id) => getThematicUnitById(id) ?? []);
}
//# sourceMappingURL=index.js.map