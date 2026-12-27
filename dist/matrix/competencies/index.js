import { enemMatrix } from "../data.js";
export function getCompetencies(areaCode) {
    return enemMatrix.areas[areaCode].competencies;
}
export function getCompetency(areaCode, competencyCode) {
    return enemMatrix.areas[areaCode].competencies.find((competency) => competency.code === competencyCode);
}
//# sourceMappingURL=index.js.map