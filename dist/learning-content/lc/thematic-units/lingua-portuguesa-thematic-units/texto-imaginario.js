import { conceptUnitIds } from "../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/concept-unit-ids.js";
import { textoImaginarioThematicUnitIds } from "../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/texto-imaginario-ids.js";
import { linguaPortuguesaThemeIds } from "../../../../ids/lc/themes-ids/lingua-portuguesa-ids.js";
// Fonte: PCN+, "O texto como representação do imaginário e a construção do patrimônio cultural"
export const textoImaginarioThematicUnits = [
    {
        id: textoImaginarioThematicUnitIds.cliche,
        themeId: linguaPortuguesaThemeIds.textoImaginarioPatrimonioCultural,
        source: "PCN",
        title: "O funcionamento discursivo do clichê",
        order: 1,
        prerequisiteUnitIds: [
            conceptUnitIds.imaginarioColetivo,
            conceptUnitIds.informacaoERedundancia,
        ],
    },
    {
        id: textoImaginarioThematicUnitIds.preconceitoParodia,
        themeId: linguaPortuguesaThemeIds.textoImaginarioPatrimonioCultural,
        source: "PCN",
        title: "Preconceito; paródia",
        order: 2,
        prerequisiteUnitIds: [
            conceptUnitIds.cultura,
            conceptUnitIds.etica,
        ],
    },
    {
        id: textoImaginarioThematicUnitIds.identidadeNacional,
        themeId: linguaPortuguesaThemeIds.textoImaginarioPatrimonioCultural,
        source: "PCN",
        title: "Identidade nacional",
        order: 3,
        prerequisiteUnitIds: [
            conceptUnitIds.cultura,
            conceptUnitIds.globalizacaoLocalizacao,
        ],
    },
];
//# sourceMappingURL=texto-imaginario.js.map