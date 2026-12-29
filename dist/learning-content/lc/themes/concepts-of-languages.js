import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import { deepFreeze } from "../../../utils/immutable.js";
export const conceptsOfLanguages = [
    {
        id: conceptOfLanguagesThemesIds.representacaoEComunicacao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Representação e Comunicação",
        order: 1,
    },
    {
        id: conceptOfLanguagesThemesIds.investigacaoECompreensao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Investigação e Compreensão",
        order: 2,
    },
    {
        id: conceptOfLanguagesThemesIds.contextualizacaoSociocultural,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Contextualização Sociocultural",
        order: 3,
    },
];
deepFreeze(conceptsOfLanguages);
//# sourceMappingURL=concepts-of-languages.js.map