import type { ThematicUnitTopic } from "../../schemas/index.js";
import {
  lcThematicUnitIds,
  lcThematicUnitTopicIds,
} from "../../ids/lc.js";

export const linguagensThematicUnitTopics: ThematicUnitTopic[] = [
  {
    id: lcThematicUnitTopicIds.textoNarrativo,
    thematicUnitId: lcThematicUnitIds.linguagemTipologiaTextual,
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
    id: lcThematicUnitTopicIds.textoDescritivo,
    thematicUnitId: lcThematicUnitIds.linguagemTipologiaTextual,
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
    id: lcThematicUnitTopicIds.textoExpositivo,
    thematicUnitId: lcThematicUnitIds.linguagemTipologiaTextual,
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
    id: lcThematicUnitTopicIds.textoArgumentativo,
    thematicUnitId: lcThematicUnitIds.linguagemTipologiaTextual,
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
    id: lcThematicUnitTopicIds.textoInjuntivo,
    thematicUnitId: lcThematicUnitIds.linguagemTipologiaTextual,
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
