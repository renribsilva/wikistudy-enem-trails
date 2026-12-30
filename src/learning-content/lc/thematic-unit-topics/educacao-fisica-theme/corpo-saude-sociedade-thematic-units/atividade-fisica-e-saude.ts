import { corpoSaudeThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/educacao-fisica-theme-ids/corpo-saude-sociedade-ids.js";
import { atividadeFisicaESaudeThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/educacao-fisica-theme-ids/corpo-saude-sociedade-thematic-units-ids/atividade-fisica-e-saude-ids.js";
import type { ThematicUnitTopic } from "../../../../../schemas/index.js";

export const atividadeFisicaESaudeThematicUnitTopics: ThematicUnitTopic[] = [
  {
    id: atividadeFisicaESaudeThematicUnitTopicIds.habitosESedentarismo,
    thematicUnitId: corpoSaudeThematicUnitIds.atividadeFisicaESaude,
    title: "Hábitos corporais e sedentarismo",
    keywords: ["sedentarismo", "hábitos", "saúde", "postura"],
    skills: ["LC_H10"],
    order: 1,
    minStudyMinutes: 30,
  },
  {
    id: atividadeFisicaESaudeThematicUnitTopicIds.autonomia,
    thematicUnitId: corpoSaudeThematicUnitIds.atividadeFisicaESaude,
    title: "Autonomia na prática de atividades",
    keywords: ["autonomia", "planejamento", "por quê, para quê e como"],
    skills: ["LC_H10"],
    order: 2,
    minStudyMinutes: 30,
  },
];
