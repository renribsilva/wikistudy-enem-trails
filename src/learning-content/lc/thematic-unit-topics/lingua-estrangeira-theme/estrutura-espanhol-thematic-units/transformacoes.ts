import { estruturaEspanholThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/lingua-estrangeira-theme-ids/estrutura-espanhol-ids.js";
import { transformacoesEspanholThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/lingua-estrangeira-theme-ids/estrutura-espanhol-thematic-units-ids/transformacoes-ids.js";
import type { ThematicUnitTopic } from "../../../../../schemas/index.js";

export const transformacoesEspanholThematicUnitTopics: ThematicUnitTopic[] = [
  {
    id: transformacoesEspanholThematicUnitTopicIds.discursoDiretoEIndireto,
    thematicUnitId: estruturaEspanholThematicUnitIds.transformacoes,
    title: "Discurso direto e indireto",
    keywords: ["estilo directo", "estilo indirecto"],
    skills: ["LC_H7"],
    order: 1,
    minStudyMinutes: 45,
  },
  {
    id: transformacoesEspanholThematicUnitTopicIds.vozPassivaESe,
    thematicUnitId: estruturaEspanholThematicUnitIds.transformacoes,
    title: "Voz passiva e construções com se",
    keywords: ["voz pasiva", "se impersonal", "pasiva refleja"],
    skills: ["LC_H7"],
    order: 2,
    minStudyMinutes: 45,
  },
];
