import { enemMatrix } from "../matrix/index.js";
import { getTrails } from "../trails/index.js";
import { validateEnemMatrix } from "./matrix.js";
import { validateLearningTrail } from "./trails.js";
/**
 * Executa todas as validações do pacote.
 *
 * Ordem de execução:
 * 1. Matriz do ENEM;
 * 2. Trilhas de aprendizagem.
 *
 * Lança um erro caso alguma validação falhe.
 */
export function validateAllData() {
    // ==========================================================
    // MATRIZ DO ENEM
    // ==========================================================
    validateEnemMatrix(enemMatrix);
    // ==========================================================
    // TRILHAS DE APRENDIZAGEM
    // ==========================================================
    for (const trail of getTrails()) {
        validateLearningTrail(trail);
    }
}
//# sourceMappingURL=run.js.map