import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { dialogoEntreTextosThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/dialogo-entre-textos-ids.js";
import { linguaPortuguesaThemeIds } from "../../../../ids/lc/themes-ids/lingua-portuguesa-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

// Fonte: PCN+, "Diálogo entre textos: um exercício de leitura"
export const dialogoEntreTextosThematicUnits: ThematicUnit[] = [
  {
    id: dialogoEntreTextosThematicUnitIds.funcaoENatureza,
    themeId: linguaPortuguesaThemeIds.dialogoEntreTextos,
    source: "PCN",
    title: "Função e natureza da intertextualidade",
    order: 1,
    prerequisiteUnitIds: [
      conceptUnitIds.texto,
      conceptUnitIds.correlacaoIdentidadeIntegracao,
    ],
  },
  {
    id: dialogoEntreTextosThematicUnitIds.protagonistaDoDiscurso,
    themeId: linguaPortuguesaThemeIds.dialogoEntreTextos,
    source: "PCN",
    title: "Protagonista do discurso; intertextualidade",
    order: 2,
    prerequisiteUnitIds: [
      conceptUnitIds.interlocucaoSignificacaoDialogismo,
      conceptUnitIds.significadoEVisaoDeMundo,
    ],
  },
];
