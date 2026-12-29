import { usosDaLinguaThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/usos-da-lingua-ids.js";
import { linguaPortuguesaThemeIds } from "../../../../ids/lc/themes-ids/lingua-portuguesa-ids.js";
import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
export const usosDaLinguaThematicUnits = [
    {
        id: usosDaLinguaThematicUnitIds.linguaFaladaEscritaGramaticaNatural,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "PCN",
        title: "Língua falada e língua escrita; gramática natural; automatização e estranhamento",
        order: 1,
        prerequisiteUnitIds: [
            conceptUnitIds.linguagens,
            conceptUnitIds.gramatica,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "PCN",
        title: "Linguagem; tipologia textual",
        order: 2,
        prerequisiteUnitIds: [
            conceptUnitIds.linguagens,
            conceptUnitIds.texto,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.generosTextuais,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "autor",
        title: "Gêneros textuais",
        order: 3,
        prerequisiteUnitIds: [
            conceptUnitIds.texto,
            conceptUnitIds.classificacao,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.coesaoECoerencia,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "autor",
        title: "Coesão e coerência",
        order: 4,
        prerequisiteUnitIds: [
            conceptUnitIds.texto,
            conceptUnitIds.correlacaoIdentidadeIntegracao,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.tipologiaTextualInterlocucao,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "PCN",
        title: "Interlocução e adequação dos tipos textuais",
        order: 5,
        prerequisiteUnitIds: [
            conceptUnitIds.texto,
            conceptUnitIds.interlocucaoSignificacaoDialogismo,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.funcoesDaLinguagem,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "autor",
        title: "Funções da linguagem",
        order: 6,
        prerequisiteUnitIds: [
            conceptUnitIds.interlocucaoSignificacaoDialogismo,
            conceptUnitIds.metalinguagem,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.giriaEContexto,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "PCN",
        title: "Gíria e contexto",
        order: 7,
        prerequisiteUnitIds: [
            conceptUnitIds.arbitrariedadeMotivacaoSigno,
            conceptUnitIds.cultura,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.linguaEContexto,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "PCN",
        title: "Língua e contexto",
        order: 8,
        prerequisiteUnitIds: [
            conceptUnitIds.cultura,
            conceptUnitIds.gramatica,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.patrimonioLinguistico,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "autor",
        title: "Patrimônio linguístico brasileiro",
        order: 9,
        prerequisiteUnitIds: [
            conceptUnitIds.cultura,
            conceptUnitIds.globalizacaoLocalizacao,
        ],
    },
    {
        id: usosDaLinguaThematicUnitIds.efeitosDeSentido,
        themeId: linguaPortuguesaThemeIds.usosDaLingua,
        source: "autor",
        title: "Efeitos de sentido",
        order: 10,
        prerequisiteUnitIds: [
            conceptUnitIds.denotacaoEConotacao,
            conceptUnitIds.interlocucaoSignificacaoDialogismo,
        ],
    },
];
//# sourceMappingURL=usos-da-lingua.js.map