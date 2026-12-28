import { lcTopics } from "../topics/index.js";
import { computeCompetencyCoverage, computeSkillCoverage, isSkill, } from "./coverage.js";
import { mappedSkills } from "./mappedSkills.js";
const allTopics = () => Object.values(lcTopics).flat();
/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(skill, doneIds) {
    if (!isSkill(skill))
        return undefined;
    return computeSkillCoverage(allTopics(), mappedSkills, skill, doneIds);
}
/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(area, competence, doneIds) {
    return computeCompetencyCoverage(allTopics(), mappedSkills, area, competence, doneIds);
}
//# sourceMappingURL=index.js.map