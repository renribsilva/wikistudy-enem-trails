import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { fazerArtisticoThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/arte-theme-ids/fazer-artistico-ids.js";
import { arteThemeIds } from "../../../../ids/lc/themes-ids/arte-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "Arte". Os temas são as três instâncias do documento; o agrupamento é do pacote.
export const fazerArtisticoThematicUnits: ThematicUnit[] = [
  {
    id: fazerArtisticoThematicUnitIds.expressaoELinguagensDaArte,
    themeId: arteThemeIds.fazerArtistico,
    source: "PCN",
    title: "Expressão e linguagens da arte",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.linguagens, conceptUnitIds.signosESimbolos],
  },
];
