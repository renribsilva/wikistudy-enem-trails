import { lcConceptIds } from "../ids/lc.js";
import { deepFreeze } from "../utils/immutable.js";
export const linguagensConcepts = [
    // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 39
    {
        id: lcConceptIds.linguagens,
        title: "Linguagens: verbal, não-verbal, digital",
        pcnCompetency: "Representação e Comunicação",
    },
    // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 40-41
    {
        id: lcConceptIds.signos,
        title: "Signo e símbolo",
        pcnCompetency: "Representação e Comunicação",
    },
];
deepFreeze(linguagensConcepts);
//# sourceMappingURL=lc.js.map