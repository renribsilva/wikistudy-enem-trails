import { estruturaInglesThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/lingua-estrangeira-theme-ids/estrutura-ingles-ids.js";
import { formacaoDePalavrasThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/lingua-estrangeira-theme-ids/estrutura-ingles-thematic-units-ids/formacao-de-palavras-ids.js";
import type { ThematicUnitTopic } from "../../../../../schemas/index.js";

export const formacaoDePalavrasThematicUnitTopics: ThematicUnitTopic[] = [
  {
    id: formacaoDePalavrasThematicUnitTopicIds.falsosCognatos,
    thematicUnitId: estruturaInglesThematicUnitIds.formacaoDePalavras,
    title: "Falsos cognatos",
    keywords: ["false friends", "cognatos"],
    skills: ["LC_H5", "LC_H7"],
    order: 1,
    minStudyMinutes: 30,
  },
  {
    id: formacaoDePalavrasThematicUnitTopicIds.prefixosESufixos,
    thematicUnitId: estruturaInglesThematicUnitIds.formacaoDePalavras,
    title: "Principais prefixos e sufixos",
    keywords: ["prefixes", "suffixes"],
    skills: ["LC_H5", "LC_H7"],
    order: 2,
    minStudyMinutes: 30,
  },
];
