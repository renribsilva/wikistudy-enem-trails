import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { arteNaSociedadeThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/arte-theme-ids/arte-na-sociedade-ids.js";
import { arteThemeIds } from "../../../../ids/lc/themes-ids/arte-ids.js";
// Fonte: PCN+, "Arte". Os temas são as três instâncias do documento; o agrupamento é do pacote.
export const arteNaSociedadeThematicUnits = [
    {
        id: arteNaSociedadeThematicUnitIds.diversidadeEValorDaArte,
        themeId: arteThemeIds.arteNaSociedade,
        source: "PCN",
        title: "Diversidade e valor da arte",
        order: 1,
        prerequisiteUnitIds: [conceptUnitIds.cultura, conceptUnitIds.imaginarioColetivo],
    },
    {
        id: arteNaSociedadeThematicUnitIds.arteNoTempo,
        themeId: arteThemeIds.arteNaSociedade,
        source: "autor",
        title: "Arte no tempo",
        order: 2,
        prerequisiteUnitIds: [conceptUnitIds.cultura],
    },
];
//# sourceMappingURL=arte-na-sociedade.js.map