import { getThemeById, getThemes, getThematicUnitById, getThematicUnitTopicsByTheme, getThematicUnitsByTheme, } from "../queries/index.js";
import { conceptOfLanguagesModule } from "../learning-content/lc/index.js";
import { computeCompetencyCoverage, computeSkillCoverage, isSkill, } from "./coverage.js";
import { mappedSkills } from "./mappedSkills.js";
// Sem idioma informado, entra tudo. Com idioma, saem as unidades do outro.
function matchesLanguage(unit, language) {
    return !language || !unit?.language || unit.language === language;
}
function topicsFor(topics, language) {
    return topics.filter((topic) => matchesLanguage(getThematicUnitById(topic.thematicUnitId), language));
}
function allTopics(language) {
    return topicsFor(getThemes().flatMap((theme) => getThematicUnitTopicsByTheme(theme.id)), language);
}
// ============================================================
// COBERTURA DE HABILIDADES
// ============================================================
/** Retorna `undefined` quando a habilidade não existe. */
export function getSkillCoverage(skill, doneIds, language) {
    if (!isSkill(skill))
        return undefined;
    const topics = allTopics(language);
    return computeSkillCoverage(topics, mappedSkills, skill, doneIds);
}
/** Retorna `undefined` quando a competência não existe. */
export function getCompetencyCoverage(area, competence, doneIds, language) {
    const topics = allTopics(language);
    return computeCompetencyCoverage(topics, mappedSkills, area, competence, doneIds);
}
/**
 * Nos temas de conceitos conta as unidades concluídas; nos demais, os tópicos.
 * Retorna `undefined` quando o tema não existe.
 */
export function getThemeCoverage(themeId, doneIds, language) {
    const theme = getThemeById(themeId);
    if (!theme)
        return undefined;
    const done = new Set(doneIds);
    const items = theme.moduleId === conceptOfLanguagesModule.id
        ? getThematicUnitsByTheme(themeId)
        : topicsFor(getThematicUnitTopicsByTheme(themeId), language);
    const count = items.filter((item) => done.has(item.id)).length;
    const total = items.length;
    return {
        themeId,
        done: count,
        total,
        ratio: total > 0 ? count / total : null,
    };
}
/**
 * Soma, em minutos, o tempo mínimo dos tópicos que atendem a todos os filtros.
 * Cada tópico entra uma só vez. Sem filtros, é o tempo do curso todo.
 */
export function getStudyTime(filter = {}) {
    const { moduleId, themeId, thematicUnitId, skill, language } = filter;
    return allTopics(language)
        .filter((topic) => {
        const unit = getThematicUnitById(topic.thematicUnitId);
        return ((!thematicUnitId || topic.thematicUnitId === thematicUnitId) &&
            (!themeId || unit?.themeId === themeId) &&
            (!moduleId || getThemeById(unit?.themeId ?? "")?.moduleId === moduleId) &&
            (!skill || topic.skills.includes(skill)));
    })
        .reduce((sum, topic) => sum + topic.minStudyMinutes, 0);
}
//# sourceMappingURL=index.js.map