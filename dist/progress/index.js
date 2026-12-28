import { getThemeById, getThemes, getThematicUnitTopicsByTheme, } from "../queries/index.js";
import { computeCompetencyCoverage, computeSkillCoverage, isSkill, } from "./coverage.js";
import { mappedSkills } from "./mappedSkills.js";
// ============================================================
// COBERTURA DE HABILIDADES
// ============================================================
/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(skill, doneIds) {
    if (!isSkill(skill))
        return undefined;
    const topics = getThemes().flatMap((theme) => getThematicUnitTopicsByTheme(theme.id));
    return computeSkillCoverage(topics, mappedSkills, skill, doneIds);
}
/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(area, competence, doneIds) {
    const topics = getThemes().flatMap((theme) => getThematicUnitTopicsByTheme(theme.id));
    return computeCompetencyCoverage(topics, mappedSkills, area, competence, doneIds);
}
/** Retorna `undefined` quando o tema não existe. */
export function getThemeCoverage(themeId, doneIds) {
    if (!getThemeById(themeId))
        return undefined;
    const done = new Set(doneIds);
    const topics = getThematicUnitTopicsByTheme(themeId);
    const count = topics.filter((topic) => done.has(topic.id)).length;
    const total = topics.length;
    return {
        themeId,
        done: count,
        total,
        ratio: total > 0 ? count / total : null,
    };
}
//# sourceMappingURL=index.js.map