import { usosDaLinguaThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-portuguesa/usos-da-lingua-thematic-unit-ids.js";
import { linguaPortuguesaThemeIds } from "../../../../ids/lc/themes-ids/lingua-portuguesa-themes-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

export const usosDaLinguaThematicUnits: ThematicUnit[] = [
  {
    id: usosDaLinguaThematicUnitIds.linguaFaladaEscritaGramaticaNatural,
    themeId: linguaPortuguesaThemeIds.usosDaLingua,
    title:
      "Língua falada e língua escrita; gramática natural; automatização e estranhamento",
    order: 1,
  },
  {
    id: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
    themeId: linguaPortuguesaThemeIds.usosDaLingua,
    title: "Linguagem; tipologia textual",
    order: 2,
  },
  {
    id: usosDaLinguaThematicUnitIds.tipologiaTextualInterlocucao,
    themeId: linguaPortuguesaThemeIds.usosDaLingua,
    title: "Tipologia textual; interlocução",
    order: 3,
  },
  {
    id: usosDaLinguaThematicUnitIds.giriaEContexto,
    themeId: linguaPortuguesaThemeIds.usosDaLingua,
    title: "Gíria e contexto",
    order: 4,
  },
  {
    id: usosDaLinguaThematicUnitIds.linguaEContexto,
    themeId: linguaPortuguesaThemeIds.usosDaLingua,
    title: "Língua e contexto",
    order: 5,
  },
];
