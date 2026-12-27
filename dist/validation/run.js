import { enemMatrix } from "../matrix/index.js";
import { getKnowledgeCategories } from "../areas/index.js";
import { getTrails } from "../trails/index.js";
import { validateEnemMatrix } from "./matrix.js";
import { validateKnowledgeCategory } from "./knowledge.js";
import { validateLearningTrail } from "./trails.js";
/**
 * Executa todas as validações do pacote.
 *
 * Ordem de execução:
 * 1. Matriz do ENEM;
 * 2. Objetos de conhecimento;
 * 3. Trilhas de aprendizagem.
 *
 * Lança um erro caso alguma validação falhe.
 */
export function validateAllData() {
    // ==========================================================
    // MATRIZ DO ENEM
    // ==========================================================
    validateEnemMatrix(enemMatrix);
    // ==========================================================
    // OBJETOS DE CONHECIMENTO
    // ==========================================================
    for (const category of getKnowledgeCategories()) {
        validateKnowledgeCategory(category);
    }
    // ==========================================================
    // TRILHAS DE APRENDIZAGEM
    // ==========================================================
    for (const trail of getTrails()) {
        validateLearningTrail(trail);
    }
}
//# sourceMappingURL=run.js.map