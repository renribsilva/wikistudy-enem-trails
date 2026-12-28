import { lcModuleIds } from "../../../ids/lc/modules-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import { deepFreeze } from "../../../utils/immutable.js";
export const conceptsOfLanguages = [
    // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 39
    {
        id: conceptOfLanguagesThemesIds.linguagens,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Linguagens: verbal, não-verbal, digital",
        order: 1,
    },
    // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 40-41
    {
        id: conceptOfLanguagesThemesIds.signosESimbolos,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Signo e símbolo",
        order: 2,
    },
    {
        id: conceptOfLanguagesThemesIds.denotacaoEConotacao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Denotação e conotação",
        order: 3,
    },
    {
        id: conceptOfLanguagesThemesIds.gramatica,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Gramática",
        order: 4,
    },
    {
        id: conceptOfLanguagesThemesIds.texto,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Texto",
        order: 5,
    },
    {
        id: conceptOfLanguagesThemesIds.interlocucaoSignificacaoDialogismo,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Interlocução, significação e dialogismo",
        order: 6,
    },
];
deepFreeze(conceptsOfLanguages);
//# sourceMappingURL=concepts-of-languages.js.map