import { usosDaLinguaThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/usos-da-lingua-ids.js";
import { tipologiaTextualThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/lingua-portuguesa-theme-ids/usos-da-lingua-thematic-units-ids/tipologia-textual-ids.js";
export const tipologiaTextualThematicUnitTopics = [
    {
        id: tipologiaTextualThematicUnitTopicIds.textoNarrativo,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        title: "Texto narrativo",
        keywords: [
            "narração",
            "narrador",
            "personagem",
            "enredo",
            "tempo",
            "espaço",
        ],
        skills: ["LC_H18"],
        order: 1,
    },
    {
        id: tipologiaTextualThematicUnitTopicIds.textoDescritivo,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        title: "Texto descritivo",
        keywords: [
            "descrição",
            "caracterização",
            "adjetivação",
            "espaço",
            "detalhamento",
        ],
        skills: ["LC_H18"],
        order: 2,
    },
    {
        id: tipologiaTextualThematicUnitTopicIds.textoExpositivo,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        title: "Texto expositivo",
        keywords: [
            "exposição",
            "informação",
            "explicação",
            "conceituação",
            "apresentação de ideias",
        ],
        skills: ["LC_H18"],
        order: 3,
    },
    {
        id: tipologiaTextualThematicUnitTopicIds.textoArgumentativo,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        title: "Texto argumentativo",
        keywords: [
            "argumentação",
            "tese",
            "argumento",
            "ponto de vista",
            "persuasão",
            "estratégias argumentativas",
        ],
        skills: ["LC_H18", "LC_H23", "LC_H24"],
        order: 4,
    },
    {
        id: tipologiaTextualThematicUnitTopicIds.textoInjuntivo,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguagemTipologiaTextual,
        title: "Texto injuntivo",
        keywords: [
            "injunção",
            "instrução",
            "orientação",
            "comando",
            "procedimento",
        ],
        skills: ["LC_H18"],
        order: 5,
    },
];
//# sourceMappingURL=tipologia-textual.js.map