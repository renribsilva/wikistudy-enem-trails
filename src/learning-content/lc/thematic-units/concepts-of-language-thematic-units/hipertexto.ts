import { hipertextoThematicUnitsIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/hipertexto-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import type { ThematicUnit } from "../../../../schemas/index.js";

export const hipertextoThematicUnits: ThematicUnit[] = [
  {
    id: hipertextoThematicUnitsIds.conceitoDeHipertexto,
    themeId: conceptOfLanguagesThemesIds.hipertexto,
    title: "Hipertexto: organização não linear e associação entre conteúdos",
    order: 1,
  },
  {
    id: hipertextoThematicUnitsIds.navegacaoESelecaoDeInformacoes,
    themeId: conceptOfLanguagesThemesIds.hipertexto,
    title: "Navegação hipertextual e seleção de informações",
    order: 2,
  },
  {
    id: hipertextoThematicUnitsIds.hipertextoETecnologiasDaInformacao,
    themeId: conceptOfLanguagesThemesIds.hipertexto,
    title: "Hipertexto e tecnologias da informação",
    order: 3,
  },
];
