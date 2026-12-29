import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { linguaPortuguesaThemeIds } from "../../../ids/lc/themes-ids/lingua-portuguesa-ids.js";
import type { Theme } from "../../../schemas/index.js";

export const linguaPortuguesaThemes: Theme[] = [
  {
    id: linguaPortuguesaThemeIds.usosDaLingua,
    moduleId: lcModuleIds.linguaPortuguesa,
    title: "Usos da língua",
    order: 1,
  },
  {
    id: linguaPortuguesaThemeIds.dialogoEntreTextos,
    moduleId: lcModuleIds.linguaPortuguesa,
    title: "Diálogo entre textos: um exercício de leitura",
    order: 2,
  },
  {
    id: linguaPortuguesaThemeIds.ensinoDeGramatica,
    moduleId: lcModuleIds.linguaPortuguesa,
    title: "Ensino de gramática: algumas reflexões",
    order: 3,
  },
  {
    id: linguaPortuguesaThemeIds.textoImaginarioPatrimonioCultural,
    moduleId: lcModuleIds.linguaPortuguesa,
    title: "O texto como representação do imaginário e a construção do patrimônio cultural",
    order: 4,
  },
];
