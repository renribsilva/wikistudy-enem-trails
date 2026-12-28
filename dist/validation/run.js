import { linguagensConcepts } from "../concepts/lc.js";
import { enemMatrix, getSkillByCode, getSkills } from "../matrix/index.js";
import { mappedSkills } from "../progress/mappedSkills.js";
import { ConceptSchema } from "../schemas/concepts/index.js";
import { TopicSchema } from "../schemas/topics/index.js";
import { lcTopics } from "../concept-topics/index.js";
import { validateEnemMatrix } from "./matrix.js";
import { validateLearningContent } from "./learning-content.js";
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
    const developed = new Set(Object.values(lcTopics)
        .flat()
        .flatMap((topic) => topic.skills));
    for (const skill of mappedSkills) {
        if (!developed.has(skill)) {
            throw new Error(`Habilidade marcada como completa, mas sem tópicos: "${skill}".`);
        }
    }
}
/** Lista o que ainda falta escrever. Não são erros. */
export function getGaps() {
    const topics = Object.values(lcTopics).flat();
    const developed = new Set(topics.flatMap((topic) => topic.skills));
    const skills = getSkills("LC").map((skill) => skill.code);
    return {
        conceptsWithoutTopics: linguagensConcepts
            .filter((concept) => !lcTopics[concept.id]?.length)
            .map((concept) => concept.title),
        skillsWithoutTopics: skills.filter((code) => !developed.has(code)),
        incompleteSkills: skills.filter((code) => developed.has(code) && !mappedSkills.includes(code)),
    };
}
// ==========================================================
// LEARNING CONTENT
// ==========================================================
validateLearningContent(linguagensConcepts);
//# sourceMappingURL=run.js.map