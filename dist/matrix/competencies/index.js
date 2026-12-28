import { getArea } from "../areas/index.js";
/** Retorna uma lista vazia quando o código não é de uma área. */
export function getCompetencies(areaCode) {
    return getArea(areaCode)?.competencies ?? [];
}
export function getCompetency(areaCode, competencyCode) {
    return getCompetencies(areaCode).find((competency) => competency.code === competencyCode);
}
//# sourceMappingURL=index.js.map