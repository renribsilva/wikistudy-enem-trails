import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { ferramentaDoCotidianoThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/informatica-theme-ids/ferramenta-do-cotidiano-ids.js";
import { informaticaThemeIds } from "../../../../ids/lc/themes-ids/informatica-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "Informática". Os temas são os eixos do documento; o agrupamento é do pacote.
export const ferramentaDoCotidianoThematicUnits: ThematicUnit[] = [
  {
    id: ferramentaDoCotidianoThematicUnitIds.informaticaNoDiaADia,
    themeId: informaticaThemeIds.ferramentaDoCotidiano,
    source: "PCN",
    title: "Informática no dia a dia",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.linguagens],
  },
];
