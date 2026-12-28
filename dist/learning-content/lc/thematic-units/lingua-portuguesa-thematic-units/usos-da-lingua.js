import { usosDaLinguaThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/usos-da-lingua-ids.js";
import { linguaPortuguesaThemeIds } from "../../../../ids/lc/themes-ids/lingua-portuguesa-ids.js";
import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
export const usosDaLinguaThematicUnits = [
    {
        id: usosDaLinguaThematicUnitIds.linguaFaladaEscritaGramaticaNatural,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        title: "Língua falada e língua escrita; gramática natural; automatização e estranhamento",
        order: 1,
        prerequisiteUnitIds: [conceptUnitIds.linguagens, conceptUnitIds.gramatica],
    },
    {
        id: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        title: "Linguagem; tipologia textual",
        order: 2,
        prerequisiteUnitIds: [conceptUnitIds.linguagens, conceptUnitIds.texto],
    },
    {
        id: usosDaLinguaThematicUnitIds.tipologiaTextualInterlocucao,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        title: "Interlocução e adequação dos tipos textuais",
        order: 3,
        prerequisiteUnitIds: [
            conceptUnitIds.texto,
            conceptUnitIds.interlocucaoSignificacaoDialogismo,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.giriaEContexto,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        title: "Gíria e contexto",
        order: 4,
        prerequisiteUnitIds: [
            conceptUnitIds.arbitrariedadeMotivacaoSigno,
            conceptUnitIds.cultura,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.linguaEContexto,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        title: "Língua e contexto",
        order: 5,
        prerequisiteUnitIds: [
            conceptUnitIds.cultura,
            conceptUnitIds.gramatica,
        ],
    },
];
//# sourceMappingURL=usos-da-lingua.js.map