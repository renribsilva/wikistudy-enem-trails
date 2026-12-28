import { conceptOfLanguagesModule, linguaPortuguesaModule, conceptsOfLanguages, linguaPortuguesaThemes, linguagensThematicUnits, signosThematicUnits, usosDaLinguaThematicUnits, sistemaDeSignosThematicUnitTopics, linguaPortuguesaThematicUnitTopics, } from "../learning-content/lc/index.js";
// ============================================================
// DADOS CONSOLIDADOS
// ============================================================
const modules = [
    conceptOfLanguagesModule,
    linguaPortuguesaModule,
];
const themes = [
    ...conceptsOfLanguages,
    ...linguaPortuguesaThemes,
];
const thematicUnits = [
    ...linguagensThematicUnits,
    ...signosThematicUnits,
    ...usosDaLinguaThematicUnits,
];
const thematicUnitTopics = [
    ...sistemaDeSignosThematicUnitTopics,
    ...linguaPortuguesaThematicUnitTopics,
];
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
//# sourceMappingURL=index.js.map