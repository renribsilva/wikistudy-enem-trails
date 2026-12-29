import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import type { Theme } from "../../../schemas/index.js";
import { deepFreeze } from "../../../utils/immutable.js";

export const conceptsOfLanguages: Theme[] = [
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
