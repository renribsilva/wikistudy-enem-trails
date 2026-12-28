import { linguagensConcepts } from "../concepts/lc.js";
import { getSkillsByCompetence } from "../matrix/index.js";
import { lcTopics } from "../topics/index.js";
/**
 * Conceitos com pelo menos um tópico ligado a uma habilidade da competência.
 * Retorna uma lista vazia quando a competência não existe ou não há conteúdo.
 */
export function getConceptsByCompetency(area, competence) {
    const skills = new Set(getSkillsByCompetence(area, competence).map((skill) => skill.code));
    return linguagensConcepts.flatMap((concept) => {
        const topics = (lcTopics[concept.id] ?? []).filter((topic) => topic.skills.some((skill) => skills.has(skill)));
        return topics.length > 0 ? [{ concept, topics }] : [];
    });
}
//# sourceMappingURL=index.js.map