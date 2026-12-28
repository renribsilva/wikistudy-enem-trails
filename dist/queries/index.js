import { linguagensConcepts } from "../concepts/lc.js";
import { lcConceptTopics } from "../concept-topics/index.js";
import { linguagensModule, linguagensThemes, linguagensThematicUnits, linguagensThematicUnitTopics, } from "../learning-content/index.js";
// ============================================================
// CONCEITOS
// ============================================================
/** Conceitos cadastrados. */
export function getConcepts() {
    return linguagensConcepts;
}
export function getConceptById(id) {
    return getConcepts().find((concept) => concept.id === id);
}
/** Tópicos de conceitos. */
export function getConceptTopics() {
    return Object.values(lcConceptTopics).flat();
}
export function getConceptTopicsByConcept(conceptId) {
    return getConceptById(conceptId)
        ? lcConceptTopics[conceptId] ?? []
        : [];
}
export function getConceptTopicById(id) {
    return getConceptTopics().find((topic) => topic.id === id);
}
export function getConceptByTopic(topicId) {
    const topic = getConceptTopicById(topicId);
    return topic ? getConceptById(topic.conceptId) : undefined;
}
// ============================================================
// MÓDULOS
// ============================================================
export function getModules() {
    return [linguagensModule];
}
export function getModuleById(id) {
    return getModules().find((module) => module.id === id);
}
// ============================================================
// TEMAS
// ============================================================
export function getThemes() {
    return linguagensThemes;
}
export function getThemeById(id) {
    return getThemes().find((theme) => theme.id === id);
}
export function getThemesByModule(moduleId) {
    return getModuleById(moduleId)
        ? getThemes().filter((theme) => theme.moduleId === moduleId)
        : [];
}
// ============================================================
// UNIDADES TEMÁTICAS
// ============================================================
export function getThematicUnits() {
    return linguagensThematicUnits;
}
export function getThematicUnitById(id) {
    return getThematicUnits().find((unit) => unit.id === id);
}
export function getThematicUnitsByTheme(themeId) {
    return getThemeById(themeId)
        ? getThematicUnits().filter((unit) => unit.themeId === themeId)
        : [];
}
// ============================================================
// TÓPICOS DAS UNIDADES TEMÁTICAS
// ============================================================
export function getThematicUnitTopics() {
    return linguagensThematicUnitTopics;
}
export function getThematicUnitTopicById(id) {
    return getThematicUnitTopics().find((topic) => topic.id === id);
}
export function getThematicUnitTopicsByUnit(thematicUnitId) {
    return getThematicUnitById(thematicUnitId)
        ? getThematicUnitTopics().filter((topic) => topic.thematicUnitId === thematicUnitId)
        : [];
}
/** Todos os tópicos das unidades temáticas de um tema. */
export function getThematicUnitTopicsByTheme(themeId) {
    const unitIds = new Set(getThematicUnitsByTheme(themeId).map((unit) => unit.id));
    return getThematicUnitTopics().filter((topic) => unitIds.has(topic.thematicUnitId));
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