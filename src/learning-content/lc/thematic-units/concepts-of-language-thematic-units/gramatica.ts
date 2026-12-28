import { gramaticaThematicUnitsIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/gramatica-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

export const gramaticaThematicUnits: ThematicUnit[] = [
  {
    id: gramaticaThematicUnitsIds.conceitoDeGramatica,
    themeId: conceptOfLanguagesThemesIds.gramatica,
    title: "Gramática: estrutura e funcionamento de uma linguagem",
    order: 1,
  },
  {
    id: gramaticaThematicUnitsIds.gramaticaDasLinguagens,
    themeId: conceptOfLanguagesThemesIds.gramatica,
    title: "Gramática das diferentes linguagens",
    order: 2,
  },
  {
    id: gramaticaThematicUnitsIds.sintaxeEOrganizacaoDosSaberes,
    themeId: conceptOfLanguagesThemesIds.gramatica,
    title: "Sintaxe e organização dos campos do conhecimento",
    order: 3,
  },
  {
    id: gramaticaThematicUnitsIds.adequacaoEEstilo,
    themeId: conceptOfLanguagesThemesIds.gramatica,
    title: "Adequação, erro e estilo nas linguagens",
    order: 4,
  },
];
