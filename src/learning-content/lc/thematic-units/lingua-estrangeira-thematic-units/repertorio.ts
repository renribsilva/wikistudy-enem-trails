import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { repertorioThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-estrangeira-theme-ids/repertorio-ids.js";
import { linguaEstrangeiraThemeIds } from "../../../../ids/lc/themes-ids/lingua-estrangeira-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "A seleção de conteúdos em Língua Estrangeira Moderna". O agrupamento em unidades é do pacote.
export const repertorioThematicUnits: ThematicUnit[] = [
  {
    id: repertorioThematicUnitIds.vocabularioEmContexto,
    themeId: linguaEstrangeiraThemeIds.repertorioVocabular,
    source: "PCN",
    title: "Vocabulário em contexto",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.denotacaoEConotacao],
  },
];
