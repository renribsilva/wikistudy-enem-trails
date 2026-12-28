import { linguagensConcepts } from "../concepts/lc.js";
import { lcConceptTopics } from "../concept-topics/index.js";
import { linguagensThematicUnitTopics, } from "../learning-content/index.js";
import { enemMatrix, getSkills } from "../matrix/index.js";
import { mappedSkills } from "../progress/mappedSkills.js";
import { ConceptSchema, ConceptTopicSchema, } from "../schemas/index.js";
import { validateEnemMatrix } from "./matrix.js";
import { validateLearningContent } from "./learning-content.js";
// ============================================================
// VALIDAÇÃO GLOBAL
// ============================================================
/**
 * Valida a matriz do ENEM, os conceitos, os tópicos de conceitos
 * e toda a estrutura de learning content.
 *
 * Reprova erros estruturais e referências inexistentes.
 * Conteúdo ainda não escrito não é erro.
 */
export function validateAllData() {
    validateEnemMatrix(enemMatrix);
    const ids = new Set();
    const addId = (id) => {
        if (ids.has(id)) {
            throw new Error(`Identificador duplicado: "${id}".`);
        }
        ids.add(id);
    };
    // ==========================================================
    // CONCEITOS
    // ==========================================================
    for (const concept of linguagensConcepts) {
        ConceptSchema.parse(concept);
        addId(concept.id);
    }
    const conceptIds = new Set(linguagensConcepts.map((concept) => concept.id));
    // ==========================================================
    // TÓPICOS DE CONCEITOS
    // ==========================================================
    for (const [conceptId, topics] of Object.entries(lcConceptTopics)) {
        if (!conceptIds.has(conceptId)) {
            throw new Error(`Tópicos de um conceito inexistente: "${conceptId}".`);
        }
        const orders = new Set();
        for (const topic of topics) {
            ConceptTopicSchema.parse(topic);
            addId(topic.id);
            if (topic.conceptId !== conceptId) {
                throw new Error(`Conceito incorreto no tópico "${topic.id}": ` +
                    `"${topic.conceptId}". Esperado: "${conceptId}".`);
            }
            if (orders.has(topic.order)) {
                throw new Error(`Ordem duplicada "${topic.order}" no conceito "${conceptId}".`);
            }
            orders.add(topic.order);
        }
    }
    // ==========================================================
    // LEARNING CONTENT
    // ==========================================================
    validateLearningContent(linguagensConcepts);
    // ==========================================================
    // HABILIDADES MAPEADAS
    // ==========================================================
    const developed = new Set(linguagensThematicUnitTopics.flatMap((topic) => topic.skills));
    for (const skill of mappedSkills) {
        if (!developed.has(skill)) {
            throw new Error(`Habilidade marcada como completa, mas sem tópicos: "${skill}".`);
        }
    }
}
// ============================================================
// LACUNAS DE CONTEÚDO
// ============================================================
/** Lista o que ainda falta escrever. Não são erros. */
export function getGaps() {
    const developed = new Set(linguagensThematicUnitTopics.flatMap((topic) => topic.skills));
    const skills = getSkills("LC").map((skill) => skill.code);
    return {
        conceptsWithoutTopics: linguagensConcepts
            .filter((concept) => !lcConceptTopics[concept.id]?.length)
            .map((concept) => concept.title),
        skillsWithoutTopics: skills.filter((code) => !developed.has(code)),
        incompleteSkills: skills.filter((code) => developed.has(code) && !mappedSkills.includes(code)),
    };
}
//# sourceMappingURL=run.js.map