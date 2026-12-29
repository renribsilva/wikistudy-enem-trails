import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { linguaEstrangeiraThemeIds } from "../../../ids/lc/themes-ids/lingua-estrangeira-ids.js";
import type { Theme } from "../../../schemas/index.js";

export const linguaEstrangeiraThemes: Theme[] = [
  {
    id: linguaEstrangeiraThemeIds.leituraEInterpretacao,
    moduleId: lcModuleIds.linguaEstrangeira,
    title: "Leitura e interpretação de textos",
    order: 1,
  },
  {
    id: linguaEstrangeiraThemeIds.repertorioVocabular,
    moduleId: lcModuleIds.linguaEstrangeira,
    title: "Aquisição de repertório vocabular",
    order: 2,
  },
  {
    id: linguaEstrangeiraThemeIds.estruturaLinguistica,
    moduleId: lcModuleIds.linguaEstrangeira,
    title: "Estrutura linguística",
    order: 3,
  },
];
