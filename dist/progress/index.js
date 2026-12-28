import { getConceptById, getTopics, getTopicsByConcept, } from "../queries/index.js";
import { computeCompetencyCoverage, computeSkillCoverage, isSkill, } from "./coverage.js";
import { mappedSkills } from "./mappedSkills.js";
/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(skill, doneIds) {
    if (!isSkill(skill))
        return undefined;
    return computeSkillCoverage(getTopics(), mappedSkills, skill, doneIds);
}
/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(area, competence, doneIds) {
    return computeCompetencyCoverage(getTopics(), mappedSkills, area, competence, doneIds);
}
/** Retorna `undefined` quando o conceito não existe. */
export function getConceptCoverage(conceptId, doneIds) {
    if (!getConceptById(conceptId))
        return undefined;
    const done = new Set(doneIds);
    const topics = getTopicsByConcept(conceptId);
    const count = topics.filter((topic) => done.has(topic.id)).length;
    const total = topics.length;
    return {
        conceptId,
        done: count,
        total,
        ratio: total > 0 ? count / total : null,
    };
}
//# sourceMappingURL=index.js.map