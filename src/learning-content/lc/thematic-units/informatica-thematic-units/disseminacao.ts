import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { disseminacaoThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/informatica-theme-ids/disseminacao-ids.js";
import { informaticaThemeIds } from "../../../../ids/lc/themes-ids/informatica-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "Informática". Os temas são os eixos do documento; o agrupamento é do pacote.
export const disseminacaoThematicUnits: ThematicUnit[] = [
  {
    id: disseminacaoThematicUnitIds.publicacaoEHipertexto,
    themeId: informaticaThemeIds.disseminacao,
    source: "PCN",
    title: "Publicação e hipertexto",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.hipertexto, conceptUnitIds.conhecimento],
  },
];
