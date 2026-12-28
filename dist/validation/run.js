import { linguagensConcepts } from "../concepts/lc.js";
import { enemMatrix, getSkillByCode } from "../matrix/index.js";
import { ConceptSchema } from "../schemas/concepts/index.js";
import { TopicSchema } from "../schemas/topics/index.js";
import { lcTopics } from "../topics/index.js";
import { validateEnemMatrix } from "./matrix.js";
/**
 * Valida a matriz do ENEM, os conceitos e os tópicos.
 *
 * Reprova erros (ids repetidos, conceito ou habilidade inexistente).
 * Conteúdo ainda não escrito não é erro.
 */
export function validateAllData() {
    validateEnemMatrix(enemMatrix);
    const ids = new Set();
    const addId = (id) => {
        if (ids.has(id))
            throw new Error(`Identificador duplicado: "${id}".`);
        ids.add(id);
    };
    for (const concept of linguagensConcepts) {
        ConceptSchema.parse(concept);
        addId(concept.id);
    }
    const conceptIds = new Set(linguagensConcepts.map((concept) => concept.id));
    for (const [conceptId, topics] of Object.entries(lcTopics)) {
        if (!conceptIds.has(conceptId)) {
            throw new Error(`Tópicos de um conceito inexistente: "${conceptId}".`);
        }
        for (const topic of topics) {
            TopicSchema.parse(topic);
            addId(topic.id);
            for (const skill of topic.skills) {
                if (!getSkillByCode(skill)) {
                    throw new Error(`Habilidade inexistente no tópico "${topic.id}": "${skill}".`);
                }
            }
        }
    }
}
//# sourceMappingURL=run.js.map