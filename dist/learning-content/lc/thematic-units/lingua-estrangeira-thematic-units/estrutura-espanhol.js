import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { estruturaEspanholThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-estrangeira-theme-ids/estrutura-espanhol-ids.js";
import { linguaEstrangeiraThemeIds } from "../../../../ids/lc/themes-ids/lingua-estrangeira-ids.js";
// Fonte: proposta do autor do pacote. O PCN+ não traz lista para o espanhol.
export const estruturaEspanholThematicUnits = [
    {
        id: estruturaEspanholThematicUnitIds.verbos,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Verbos",
        order: 8,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaEspanholThematicUnitIds.substantivosEDeterminantes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Substantivos e determinantes",
        order: 9,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaEspanholThematicUnitIds.pronomes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Pronomes",
        order: 10,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaEspanholThematicUnitIds.modificadoresEPreposicoes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Modificadores e preposições",
        order: 11,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaEspanholThematicUnitIds.oracoesEConexao,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Orações e conexão",
        order: 12,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaEspanholThematicUnitIds.transformacoes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Transformações da frase",
        order: 13,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaEspanholThematicUnitIds.formacaoDePalavras,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "autor",
        language: "es",
        title: "Formação de palavras",
        order: 14,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
];
//# sourceMappingURL=estrutura-espanhol.js.map