import { linguagensThematicUnitsIds } from "../../../../../ids/lc/thematic-unit-ids/concepts-of-languages-theme-ids/linguagens-ids.js";

import { sistemaDeSignosThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/concepts-of-languages-theme-ids/linguagens-thematic-units-ids/sistema-de-signos-ids.js";

import type { ThematicUnitTopic } from "../../../../../schemas/index.js";

export const sistemaDeSignosThematicUnitTopics: ThematicUnitTopic[] = [
  {
    id: sistemaDeSignosThematicUnitTopicIds.linguagemEComunicacao,
    thematicUnitId: linguagensThematicUnitsIds.sistemaDeSignos,
    title: "Linguagem e comunicação",
    keywords: [
      "linguagem",
      "comunicação",
      "interação",
      "expressão",
      "produção de sentidos",
      "comunicação humana",
    ],
    skills: ["LC_H1"],
    order: 1,
  },
  {
    id: sistemaDeSignosThematicUnitTopicIds.linguagemComoSistemaDeSignos,
    thematicUnitId: linguagensThematicUnitsIds.sistemaDeSignos,
    title: "Linguagem como sistema de signos",
    keywords: [
      "sistema de signos",
      "signos",
      "organização",
      "representação",
      "comunicação",
      "sistemas de comunicação",
    ],
    skills: ["LC_H1"],
    order: 2,
  },
  {
    id: sistemaDeSignosThematicUnitTopicIds.signoSignificanteSignificado,
    thematicUnitId: linguagensThematicUnitsIds.sistemaDeSignos,
    title: "Signo, significante e significado",
    keywords: [
      "signo",
      "significante",
      "significado",
      "representação",
      "sentido",
      "relação entre forma e conceito",
    ],
    skills: ["LC_H1"],
    order: 3,
  },
  {
    id: sistemaDeSignosThematicUnitTopicIds.codigoEConvencao,
    thematicUnitId: linguagensThematicUnitsIds.sistemaDeSignos,
    title: "Código e convenção na comunicação",
    keywords: [
      "código",
      "convenção",
      "regras compartilhadas",
      "significação",
      "comunidade",
      "interpretação",
    ],
    skills: ["LC_H1"],
    order: 4,
  },
  {
    id: sistemaDeSignosThematicUnitTopicIds.sistemasDeSignosEProducaoDeSentidos,
    thematicUnitId: linguagensThematicUnitsIds.sistemaDeSignos,
    title: "Sistemas de signos e produção de sentidos",
    keywords: [
      "sistemas de signos",
      "produção de sentidos",
      "contexto",
      "interpretação",
      "comunicação",
      "recursos expressivos",
    ],
    skills: ["LC_H1"],
    order: 5,
  },
];
