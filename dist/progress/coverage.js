import { getSkillByCode, getSkillsByCompetence } from "../matrix/index.js";
export function computeSkillCoverage(topics, mapped, skill, doneIds) {
    const done = new Set(doneIds);
    const related = topics.filter((topic) => topic.skills.includes(skill));
    const count = related.filter((topic) => done.has(topic.id)).length;
    const total = related.length;
    return {
        skill,
        done: count,
        total,
        ratio: mapped.includes(skill) && total > 0 ? count / total : null,
    };
}
/** Retorna `undefined` quando a competência não existe. */
export function computeCompetencyCoverage(topics, mapped, area, competence, doneIds) {
    const skills = getSkillsByCompetence(area, competence).map((skill) => computeSkillCoverage(topics, mapped, skill.code, doneIds));
    if (skills.length === 0)
        return undefined;
    let sum = 0;
    for (const { ratio } of skills) {
        if (ratio === null)
            return { ratio: null, skills };
        sum += ratio;
    }
    return { ratio: sum / skills.length, skills };
}
export function isSkill(code) {
    return getSkillByCode(code) !== undefined;
}
//# sourceMappingURL=coverage.js.map