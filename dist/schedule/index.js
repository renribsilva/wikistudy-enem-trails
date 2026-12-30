import { getThemeById, getThematicUnitById, getThematicUnitTopics, } from "../queries/index.js";
function position(unit, thematicUnitId = unit.id) {
    return {
        moduleId: getThemeById(unit.themeId).moduleId,
        themeId: unit.themeId,
        thematicUnitId,
    };
}
/**
 * Unidades que ainda podem ser programadas: os tópicos pendentes e, antes
 * deles, os pré-requisitos pendentes de que dependem, cada um uma só vez.
 * Informe o idioma para deixar de fora as unidades do outro.
 */
export function getSchedulableUnits(filter = {}) {
    const { language } = filter;
    const done = new Set(filter.doneIds);
    const needed = new Set();
    const topics = [];
    for (const topic of getThematicUnitTopics()) {
        const unit = getThematicUnitById(topic.thematicUnitId);
        const otherLanguage = language && unit.language && unit.language !== language;
        if (otherLanguage || done.has(topic.id))
            continue;
        const prerequisiteIds = (unit.prerequisiteUnitIds ?? []).filter((id) => !done.has(id));
        prerequisiteIds.forEach((id) => needed.add(id));
        topics.push({
            id: topic.id,
            type: "topic",
            ...position(unit),
            durationInMinutes: topic.minStudyMinutes,
            skills: [...topic.skills],
            prerequisiteIds,
        });
    }
    const prerequisites = [...needed].map((id) => {
        const unit = getThematicUnitById(id);
        return {
            id,
            type: "prerequisite",
            ...position(unit),
            durationInMinutes: unit.minStudyMinutes,
            skills: [],
            prerequisiteIds: [],
        };
    });
    return [...prerequisites, ...topics];
}
//# sourceMappingURL=index.js.map