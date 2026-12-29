import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { ensinoDeGramaticaThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/ensino-de-gramatica-ids.js";
import { linguaPortuguesaThemeIds } from "../../../../ids/lc/themes-ids/lingua-portuguesa-ids.js";
// Fonte: PCN+, "Ensino de gramática: algumas reflexões"
export const ensinoDeGramaticaThematicUnits = [
    {
        id: ensinoDeGramaticaThematicUnitIds.linguisticaEGramaticalidade,
        themeId: linguaPortuguesaThemeIds.ensinoDeGramatica,
        source: "PCN",
        title: "Gramática; linguística; gramaticalidade",
        order: 1,
        prerequisiteUnitIds: [
            conceptUnitIds.gramatica,
            conceptUnitIds.linguagens,
        ],
    },
    {
        id: ensinoDeGramaticaThematicUnitIds.normativaEErro,
        themeId: linguaPortuguesaThemeIds.ensinoDeGramatica,
        source: "PCN",
        title: "Gramática normativa; erro",
        order: 2,
        prerequisiteUnitIds: [
            conceptUnitIds.gramatica,
            conceptUnitIds.negociacaoDeSentidos,
        ],
    },
    {
        id: ensinoDeGramaticaThematicUnitIds.cienciaVersusAchismo,
        themeId: linguaPortuguesaThemeIds.ensinoDeGramatica,
        source: "PCN",
        title: "Gramática normativa; ciência versus achismo",
        order: 3,
        prerequisiteUnitIds: [
            conceptUnitIds.gramatica,
            conceptUnitIds.conhecimento,
        ],
    },
];
//# sourceMappingURL=ensino-de-gramatica.js.map