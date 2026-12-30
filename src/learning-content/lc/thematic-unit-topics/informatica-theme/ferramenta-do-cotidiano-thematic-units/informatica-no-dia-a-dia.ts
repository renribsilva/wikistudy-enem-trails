import { ferramentaDoCotidianoThematicUnitIds } from "../../../../../ids/lc/thematic-unit-ids/informatica-theme-ids/ferramenta-do-cotidiano-ids.js";
import { informaticaNoDiaADiaThematicUnitTopicIds } from "../../../../../ids/lc/thematic-unit-topics-ids/informatica-theme-ids/ferramenta-do-cotidiano-thematic-units-ids/informatica-no-dia-a-dia-ids.js";
import type { ThematicUnitTopic } from "../../../../../schemas/index.js";

export const informaticaNoDiaADiaThematicUnitTopics: ThematicUnitTopic[] = [
  {
    id: informaticaNoDiaADiaThematicUnitTopicIds.equipamentosEProgramas,
    thematicUnitId: ferramentaDoCotidianoThematicUnitIds.informaticaNoDiaADia,
    title: "Equipamentos e programas básicos",
    keywords: ["equipamentos", "sistema operacional", "editor de texto", "planilha", "apresentação"],
    skills: ["LC_H29"],
    order: 1,
    minStudyMinutes: 30,
  },
  {
    id: informaticaNoDiaADiaThematicUnitTopicIds.trabalhoEEstudo,
    thematicUnitId: ferramentaDoCotidianoThematicUnitIds.informaticaNoDiaADia,
    title: "Trabalho, estudo e organização da informação",
    keywords: ["trabalho", "estudo", "arquivos", "organização"],
    skills: ["LC_H30"],
    order: 2,
    minStudyMinutes: 30,
  },
];
