import { getAreas, getArea } from "../areas/index.js";
/**
 * Sem `areaCode`, retorna as competências de todas as áreas.
 * Retorna uma lista vazia quando o código não é de uma área.
 */
export function getCompetencies(areaCode) {
    if (areaCode === undefined) {
        return getAreas().flatMap((area) => getArea(area.code)?.competencies ?? []);
    }
    return getArea(areaCode)?.competencies ?? [];
}
export function getCompetency(areaCode, competencyCode) {
    return getCompetencies(areaCode).find((competency) => competency.code === competencyCode);
}
//# sourceMappingURL=index.js.map