import { lcModuleIds } from "../../../ids/lc/modules-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../ids/lc/themes-ids/concepts-of-languages-themes-ids.js";
import type { Theme } from "../../../schemas/index.js";
import { deepFreeze } from "../../../utils/immutable.js";

export const conceptsOfLanguages: Theme[] = [
  // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 39
  {
    id: conceptOfLanguagesThemesIds.linguagens,
    moduleId: lcModuleIds.conceptsOfLanguages,
    title: "Linguagens: verbal, não-verbal, digital",
    order: 1
  },
  // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 40-41
  {
    id: conceptOfLanguagesThemesIds.signos,
    moduleId: lcModuleIds.conceptsOfLanguages,
    title: "Signo e símbolo",
    order: 2
  },
];

deepFreeze(conceptsOfLanguages);
