import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { mediadorDaComunicacaoThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/informatica-theme-ids/mediador-da-comunicacao-ids.js";
import { informaticaThemeIds } from "../../../../ids/lc/themes-ids/informatica-ids.js";
// Fonte: PCN+, "Informática". Os temas são os eixos do documento; o agrupamento é do pacote.
export const mediadorDaComunicacaoThematicUnits = [
    {
        id: mediadorDaComunicacaoThematicUnitIds.comunicacaoEmRede,
        themeId: informaticaThemeIds.mediadorDaComunicacao,
        source: "PCN",
        title: "Comunicação em rede",
        order: 1,
        prerequisiteUnitIds: [conceptUnitIds.interlocucaoSignificacaoDialogismo, conceptUnitIds.globalizacaoLocalizacao],
    },
    {
        id: mediadorDaComunicacaoThematicUnitIds.impactosSociais,
        themeId: informaticaThemeIds.mediadorDaComunicacao,
        source: "autor",
        title: "Impactos sociais das tecnologias",
        order: 2,
        prerequisiteUnitIds: [conceptUnitIds.etica, conceptUnitIds.cidadania],
    },
];
//# sourceMappingURL=mediador-da-comunicacao.js.map