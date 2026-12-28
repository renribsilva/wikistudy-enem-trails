import { arbitrariedadeMotivacaoSignoThematicUnitsIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/arbitrariedade-motivacao-signo-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

export const arbitrariedadeMotivacaoSignoThematicUnits: ThematicUnit[] = [
  {
    id: arbitrariedadeMotivacaoSignoThematicUnitsIds.arbitrariedadeECriacaoCultural,
    themeId: conceptOfLanguagesThemesIds.arbitrariedadeMotivacaoSigno,
    title: "Arbitrariedade do signo e criação cultural das linguagens",
    order: 1,
  },
  {
    id: arbitrariedadeMotivacaoSignoThematicUnitsIds.motivacaoSocialDasEscolhas,
    themeId: conceptOfLanguagesThemesIds.arbitrariedadeMotivacaoSigno,
    title: "Motivação social das escolhas linguísticas",
    order: 2,
  },
  {
    id: arbitrariedadeMotivacaoSignoThematicUnitsIds.adequacaoEPreconceitoLinguistico,
    themeId: conceptOfLanguagesThemesIds.arbitrariedadeMotivacaoSigno,
    title: "Adequação linguística, relações entre certo e errado e preconceito linguístico",
    order: 3,
  },
];
