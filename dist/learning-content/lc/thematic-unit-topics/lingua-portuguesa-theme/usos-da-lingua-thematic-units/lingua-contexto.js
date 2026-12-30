import { usosDaLinguaThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/lingua-portuguesa-theme-ids/usos-da-lingua-ids.js";
import { linguaContextoThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/lingua-portuguesa-theme-ids/usos-da-lingua-thematic-units-ids/lingua-contexto-ids.js";
export const linguaContextoThematicUnitTopics = [
    {
        id: linguaContextoThematicUnitTopicIds.variacaoEspacoGrupoTempo,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguaEContexto,
        title: "Variação no espaço, no grupo e no tempo",
        keywords: [
            "variação diatópica",
            "variação diastrática",
            "variação diacrônica",
            "variação diamésica",
            "dialeto",
            "socioleto",
            "sotaque",
        ],
        skills: ["LC_H25"],
        order: 1,
        minStudyMinutes: 30,
    },
    {
        id: linguaContextoThematicUnitTopicIds.somPalavraFrase,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguaEContexto,
        title: "O que varia: som, palavra e frase",
        keywords: ["variação fonética", "variação lexical", "variação morfológica", "variação sintática"],
        skills: ["LC_H25"],
        order: 2,
        minStudyMinutes: 45,
    },
    {
        id: linguaContextoThematicUnitTopicIds.registroNormaPreconceito,
        thematicUnitId: usosDaLinguaThematicUnitIds.linguaEContexto,
        title: "Registro, norma-padrão e preconceito linguístico",
        keywords: ["registro formal", "registro informal", "variação diafásica", "norma-padrão", "preconceito linguístico"],
        skills: ["LC_H26", "LC_H27"],
        order: 3,
        minStudyMinutes: 45,
    },
];
//# sourceMappingURL=lingua-contexto.js.map