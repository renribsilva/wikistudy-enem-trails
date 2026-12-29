import { usosDaLinguaThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/usos-da-lingua-ids.js";
import { coesaoCoerenciaThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/lingua-portuguesa-theme-ids/usos-da-lingua-thematic-units-ids/coesao-coerencia-ids.js";
export const coesaoCoerenciaThematicUnitTopics = [
    {
        id: coesaoCoerenciaThematicUnitTopicIds.coesaoReferencial,
        thematicUnitId: usosDaLinguaThematicUnitIds.coesaoECoerencia,
        title: "Coesão referencial",
        keywords: ["referenciação", "anáfora", "catáfora", "dêixis", "substituição", "elipse"],
        skills: ["LC_H18"],
        order: 1,
    },
    {
        id: coesaoCoerenciaThematicUnitTopicIds.coesaoSequencial,
        thematicUnitId: usosDaLinguaThematicUnitIds.coesaoECoerencia,
        title: "Coesão sequencial e progressão temática",
        keywords: ["conectores", "progressão temática", "paráfrase", "paralelismo", "marcadores textuais"],
        skills: ["LC_H18"],
        order: 2,
    },
    {
        id: coesaoCoerenciaThematicUnitTopicIds.coerencia,
        thematicUnitId: usosDaLinguaThematicUnitIds.coesaoECoerencia,
        title: "Coerência",
        keywords: ["coerência", "não contradição", "conhecimento de mundo", "inferência", "situacionalidade"],
        skills: ["LC_H18", "LC_H22"],
        order: 3,
    },
];
//# sourceMappingURL=coesao-coerencia.js.map