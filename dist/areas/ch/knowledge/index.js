import identitiesData from "./identities.json" with { type: "json" };
import geographyData from "./geography.json" with { type: "json" };
import institutionsData from "./institutions.json" with { type: "json" };
import workData from "./work.json" with { type: "json" };
import citizenshipData from "./citizenship.json" with { type: "json" };
import environmentData from "./environment.json" with { type: "json" };
import { getSkillByCode } from "../../../matrix/index.js";
import { KnowledgeCategorySchema } from "../../../schemas/knowledge/index.js";
// ============================================================
// DADOS
// ============================================================
export const identities = KnowledgeCategorySchema.parse(identitiesData);
export const geography = KnowledgeCategorySchema.parse(geographyData);
export const institutions = KnowledgeCategorySchema.parse(institutionsData);
export const work = KnowledgeCategorySchema.parse(workData);
export const citizenship = KnowledgeCategorySchema.parse(citizenshipData);
export const environment = KnowledgeCategorySchema.parse(environmentData);
export const knowledge = {
    identities,
    geography,
    institutions,
    work,
    citizenship,
    environment,
};
// ============================================================
// CATEGORIAS
// ============================================================
export function getKnowledgeCategories() {
    return Object.values(knowledge);
}
// ============================================================
// TÓPICOS
// ============================================================
export function getKnowledgeTopics() {
    return Object.values(knowledge).flatMap((category) => category.topics);
}
export function getKnowledgeTopicById(id) {
    return getKnowledgeTopics().find((topic) => topic.id === id);
}
// ============================================================
// HABILIDADES
// ============================================================
/**
 * Retorna os tópicos associados a uma habilidade,
 * independentemente do tipo de associação.
 */
export function getKnowledgeTopicsBySkill(skillCode) {
    const skill = getSkillByCode(skillCode);
    if (!skill)
        return [];
    return getKnowledgeTopics().filter((topic) => topic.skills.direct.includes(skillCode) ||
        topic.skills.pedagogical.includes(skillCode));
}
/**
 * Retorna as habilidades diretamente associadas a um tópico.
 */
export function getDirectKnowledgeSkills(topicId) {
    const topic = getKnowledgeTopicById(topicId);
    if (!topic)
        return [];
    return topic.skills.direct
        .map((code) => getSkillByCode(code))
        .filter((skill) => skill !== undefined);
}
/**
 * Retorna as habilidades pedagogicamente associadas a um tópico.
 */
export function getPedagogicalKnowledgeSkills(topicId) {
    const topic = getKnowledgeTopicById(topicId);
    if (!topic)
        return [];
    return topic.skills.pedagogical
        .map((code) => getSkillByCode(code))
        .filter((skill) => skill !== undefined);
}
/**
 * Retorna todas as habilidades associadas a um tópico.
 */
export function getKnowledgeSkills(topicId) {
    return [
        ...getDirectKnowledgeSkills(topicId),
        ...getPedagogicalKnowledgeSkills(topicId),
    ];
}
//# sourceMappingURL=index.js.map