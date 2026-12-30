import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { corpoSaudeThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/educacao-fisica-theme-ids/corpo-saude-sociedade-ids.js";
import { educacaoFisicaThemeIds } from "../../../../ids/lc/themes-ids/educacao-fisica-ids.js";
// Fonte: PCN+, "Educação Física". O PCN+ não traz tabela de temas: o agrupamento é do pacote.
export const corpoSaudeThematicUnits = [
    {
        id: corpoSaudeThematicUnitIds.atividadeFisicaESaude,
        themeId: educacaoFisicaThemeIds.corpoSaudeESociedade,
        source: "PCN",
        title: "Atividade física e saúde",
        order: 1,
        prerequisiteUnitIds: [conceptUnitIds.conhecimento],
    },
    {
        id: corpoSaudeThematicUnitIds.corpoEMidia,
        themeId: educacaoFisicaThemeIds.corpoSaudeESociedade,
        source: "PCN",
        title: "Corpo e mídia",
        order: 2,
        prerequisiteUnitIds: [conceptUnitIds.informacaoERedundancia, conceptUnitIds.imaginarioColetivo],
    },
    {
        id: corpoSaudeThematicUnitIds.linguagemCorporalEInclusao,
        themeId: educacaoFisicaThemeIds.corpoSaudeESociedade,
        source: "PCN",
        title: "Linguagem corporal e inclusão",
        order: 3,
        prerequisiteUnitIds: [conceptUnitIds.linguagens, conceptUnitIds.denotacaoEConotacao],
    },
];
//# sourceMappingURL=corpo-saude-sociedade.js.map