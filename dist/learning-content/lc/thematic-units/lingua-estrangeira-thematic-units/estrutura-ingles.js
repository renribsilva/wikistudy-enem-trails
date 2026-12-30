import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { estruturaInglesThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-estrangeira-theme-ids/estrutura-ingles-ids.js";
import { linguaEstrangeiraThemeIds } from "../../../../ids/lc/themes-ids/lingua-estrangeira-ids.js";
// Fonte: PCN+, "A seleção de conteúdos em Língua Estrangeira Moderna". O agrupamento em unidades é do pacote.
export const estruturaInglesThematicUnits = [
    {
        id: estruturaInglesThematicUnitIds.verbos,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Verbos",
        order: 1,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaInglesThematicUnitIds.substantivosEDeterminantes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Substantivos e determinantes",
        order: 2,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaInglesThematicUnitIds.pronomes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Pronomes",
        order: 3,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaInglesThematicUnitIds.modificadoresEPreposicoes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Modificadores e preposições",
        order: 4,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaInglesThematicUnitIds.oracoesEConexao,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Orações e conexão",
        order: 5,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaInglesThematicUnitIds.transformacoes,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Transformações da frase",
        order: 6,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
    {
        id: estruturaInglesThematicUnitIds.formacaoDePalavras,
        themeId: linguaEstrangeiraThemeIds.estruturaLinguistica,
        source: "PCN",
        language: "en",
        title: "Formação de palavras",
        order: 7,
        prerequisiteUnitIds: [conceptUnitIds.gramatica],
    },
];
//# sourceMappingURL=estrutura-ingles.js.map