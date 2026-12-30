import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { praticasCorporaisThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/educacao-fisica-theme-ids/praticas-corporais-ids.js";
import { educacaoFisicaThemeIds } from "../../../../ids/lc/themes-ids/educacao-fisica-ids.js";
// Fonte: PCN+, "Educação Física". O PCN+ não traz tabela de temas: o agrupamento é do pacote.
export const praticasCorporaisThematicUnits = [
    {
        id: praticasCorporaisThematicUnitIds.praticasDaCulturaCorporal,
        themeId: educacaoFisicaThemeIds.praticasCorporais,
        source: "PCN",
        title: "Práticas da cultura corporal",
        order: 1,
        prerequisiteUnitIds: [conceptUnitIds.classificacao, conceptUnitIds.cultura],
    },
];
//# sourceMappingURL=praticas-corporais.js.map