import { enemMatrix } from "../data.js";
import { getAreas, getArea } from "../areas/index.js";
/**
 * Sem `areaCode`, retorna as habilidades de todas as áreas.
 * Retorna uma lista vazia quando o código não é de uma área.
 */
export function getSkills(areaCode) {
    if (areaCode === undefined) {
        return getAreas().flatMap((area) => getArea(area.code)?.skills ?? []);
    }
    return getArea(areaCode)?.skills ?? [];
}
export function getSkillsByCompetence(areaCode, competence) {
    return getSkills(areaCode).filter((skill) => skill.competence === competence);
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