import { getThemeById, getThemes, getThematicUnitTopicsByTheme, getThematicUnitsByTheme, } from "../queries/index.js";
import { conceptOfLanguagesModule } from "../learning-content/lc/index.js";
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
/**
 * Nos temas de conceitos conta as unidades concluídas; nos demais, os tópicos.
 * Retorna `undefined` quando o tema não existe.
 */
export function getThemeCoverage(themeId, doneIds) {
    const theme = getThemeById(themeId);
    if (!theme)
        return undefined;
    const done = new Set(doneIds);
    const items = theme.moduleId === conceptOfLanguagesModule.id
        ? getThematicUnitsByTheme(themeId)
        : getThematicUnitTopicsByTheme(themeId);
    const count = items.filter((item) => done.has(item.id)).length;
    const total = items.length;
    return {
        themeId,
        done: count,
        total,
        ratio: total > 0 ? count / total : null,
    };
}
//# sourceMappingURL=index.js.map