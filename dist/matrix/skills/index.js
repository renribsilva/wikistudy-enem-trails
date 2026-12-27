import { enemMatrix } from "../data.js";
export function getSkills(areaCode) {
    return enemMatrix.areas[areaCode].skills;
}
export function getSkillsByCompetence(areaCode, competence) {
    return enemMatrix.areas[areaCode].skills.filter((skill) => skill.competence === competence);
}
export function getSkillByCode(code) {
    for (const area of Object.values(enemMatrix.areas)) {
        const skill = area.skills.find((item) => item.code === code);
        if (skill)
            return skill;
    }
    return undefined;
}
//# sourceMappingURL=index.js.map