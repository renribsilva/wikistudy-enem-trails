import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { apreciacaoDaArteThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/arte-theme-ids/apreciacao-da-arte-ids.js";
import { arteThemeIds } from "../../../../ids/lc/themes-ids/arte-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "Arte". Os temas são as três instâncias do documento; o agrupamento é do pacote.
export const apreciacaoDaArteThematicUnits: ThematicUnit[] = [
  {
    id: apreciacaoDaArteThematicUnitIds.apreciarPesquisarEPreservar,
    themeId: arteThemeIds.apreciacaoDaArte,
    source: "PCN",
    title: "Apreciar, pesquisar e preservar",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.denotacaoEConotacao, conceptUnitIds.desfrute],
  },
];
