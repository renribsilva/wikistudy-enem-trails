import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { leituraThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-estrangeira-theme-ids/leitura-ids.js";
import { linguaEstrangeiraThemeIds } from "../../../../ids/lc/themes-ids/lingua-estrangeira-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "A seleção de conteúdos em Língua Estrangeira Moderna". O agrupamento em unidades é do pacote.
export const leituraThematicUnits: ThematicUnit[] = [
  {
    id: leituraThematicUnitIds.leituraEmLinguaEstrangeira,
    themeId: linguaEstrangeiraThemeIds.leituraEInterpretacao,
    source: "PCN",
    title: "Leitura de textos em língua estrangeira",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.texto, conceptUnitIds.cultura],
  },
];
