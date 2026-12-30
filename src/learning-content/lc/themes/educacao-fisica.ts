import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { educacaoFisicaThemeIds } from "../../../ids/lc/themes-ids/educacao-fisica-ids.js";
import type { Theme } from "../../../schemas/index.js";

export const educacaoFisicaThemes: Theme[] = [
  {
    id: educacaoFisicaThemeIds.praticasCorporais,
    moduleId: lcModuleIds.educacaoFisica,
    title: "Práticas corporais",
    order: 1,
  },
  {
    id: educacaoFisicaThemeIds.corpoSaudeESociedade,
    moduleId: lcModuleIds.educacaoFisica,
    title: "Corpo, saúde e sociedade",
    order: 2,
  },
];
