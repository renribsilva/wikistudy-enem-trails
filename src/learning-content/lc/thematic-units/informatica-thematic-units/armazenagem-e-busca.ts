import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { armazenagemEBuscaThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/informatica-theme-ids/armazenagem-e-busca-ids.js";
import { informaticaThemeIds } from "../../../../ids/lc/themes-ids/informatica-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "Informática". Os temas são os eixos do documento; o agrupamento é do pacote.
export const armazenagemEBuscaThematicUnits: ThematicUnit[] = [
  {
    id: armazenagemEBuscaThematicUnitIds.buscaEAvaliacao,
    themeId: informaticaThemeIds.armazenagemEBusca,
    source: "PCN",
    title: "Busca e avaliação da informação",
    order: 1,
    prerequisiteUnitIds: [conceptUnitIds.informacaoERedundancia],
  },
];
