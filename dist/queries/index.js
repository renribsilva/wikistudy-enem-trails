import { linguagensConcepts } from "../concepts/lc.js";
import { getAreas, getSkills, getSkillsByCompetence } from "../matrix/index.js";
import { lcTopics } from "../concept-topics/index.js";
// Ao criar uma área, registre aqui os conceitos dela.
const conceptsByArea = {
    LC: linguagensConcepts,
};
/** Sem `area`, retorna os conceitos de todas as áreas. */
export function getConcepts(area) {
    if (area === undefined)
        return Object.values(conceptsByArea).flat();
    return Object.hasOwn(conceptsByArea, area) ? conceptsByArea[area] : [];
}
/** Sem `area`, retorna os tópicos de todas as áreas. */
export function getTopics(area) {
    return getConcepts(area).flatMap((concept) => lcTopics[concept.id] ?? []);
}
export function getConceptById(id) {
    return getConcepts().find((concept) => concept.id === id);
}
export function getTopicsByConcept(conceptId) {
    return getConceptById(conceptId) ? (lcTopics[conceptId] ?? []) : [];
}
export function getTopicById(id) {
    return getTopics().find((topic) => topic.id === id);
}
/** Conceito ao qual o tópico pertence. */
export function getConceptByTopic(topicId) {
    return getConcepts().find((concept) => lcTopics[concept.id]?.some((topic) => topic.id === topicId));
}
function filterConcepts(skills) {
    return getConcepts().flatMap((concept) => {
        const topics = (lcTopics[concept.id] ?? []).filter((topic) => topic.skills.some((skill) => skills.has(skill)));
        return topics.length > 0 ? [{ concept, topics }] : [];
    });
}
/** Conceitos com pelo menos um tópico ligado à habilidade. */
export function getConceptsBySkill(skillCode) {
    return filterConcepts(new Set([skillCode]));
}
/** Conceitos com pelo menos um tópico ligado à competência do ENEM. */
export function getConceptsByCompetency(area, competence) {
    return filterConcepts(new Set(getSkillsByCompetence(area, competence).map((skill) => skill.code)));
}
/** Habilidades desenvolvidas pelo conceito, na ordem da matriz. */
export function getSkillsByConcept(conceptId) {
    const codes = new Set(getTopicsByConcept(conceptId).flatMap((topic) => topic.skills));
    return getAreas()
        .flatMap((area) => getSkills(area.code))
        .filter((skill) => codes.has(skill.code));
}
//# sourceMappingURL=index.js.map