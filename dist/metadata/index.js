import { getModules, getThemesByModule, getThematicUnitsByTheme, getThematicUnitTopicsByUnit, } from "../queries/index.js";
/** Deve ser igual à versão do package.json. */
const VERSION = "1.0.0";
const REFERENCE = "PCN+ Ensino Médio, Linguagens, Códigos e suas Tecnologias (2002)";
function sum(items, value) {
    return items.reduce((total, item) => total + value(item), 0);
}
/**
 * Contagens e tempos do curso, por módulo, tema e unidade temática.
 * Informe o idioma para deixar de fora as unidades do outro.
 */
export function getMetadata(language) {
    const modules = getModules().map((module) => {
        const themes = getThemesByModule(module.id).map((theme) => {
            const thematicUnits = getThematicUnitsByTheme(theme.id)
                .filter((unit) => !language || !unit.language || unit.language === language)
                .map((unit) => {
                const topics = getThematicUnitTopicsByUnit(unit.id);
                return {
                    id: unit.id,
                    title: unit.title,
                    counts: { topics: topics.length },
                    studyMinutes: sum(topics, (topic) => topic.minStudyMinutes),
                };
            });
            return {
                id: theme.id,
                title: theme.title,
                counts: {
                    thematicUnits: thematicUnits.length,
                    topics: sum(thematicUnits, (unit) => unit.counts.topics),
                },
                studyMinutes: sum(thematicUnits, (unit) => unit.studyMinutes),
                thematicUnits,
            };
        });
        return {
            id: module.id,
            title: module.title,
            counts: {
                themes: themes.length,
                thematicUnits: sum(themes, (theme) => theme.counts.thematicUnits),
                topics: sum(themes, (theme) => theme.counts.topics),
            },
            studyMinutes: sum(themes, (theme) => theme.studyMinutes),
            themes,
        };
    });
    return {
        version: VERSION,
        reference: REFERENCE,
        counts: {
            modules: modules.length,
            themes: sum(modules, (module) => module.counts.themes),
            thematicUnits: sum(modules, (module) => module.counts.thematicUnits),
            topics: sum(modules, (module) => module.counts.topics),
        },
        studyMinutes: sum(modules, (module) => module.studyMinutes),
        modules,
    };
}
//# sourceMappingURL=index.js.map