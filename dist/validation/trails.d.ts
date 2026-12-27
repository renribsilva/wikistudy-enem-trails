import type { LearningTrail } from "../types/index.js";
/**
 * Valida estrutural e semanticamente uma trilha de aprendizagem.
 *
 * Validação estrutural:
 * - Verifica campos obrigatórios;
 * - Verifica tipos de dados;
 * - Verifica formatos e estruturas aninhadas.
 *
 * Validação semântica:
 * - Verifica a existência das competências;
 * - Verifica a existência das habilidades;
 * - Verifica a compatibilidade das habilidades com a área;
 * - Verifica a compatibilidade das habilidades com as competências.
 *
 * Lança um erro caso encontre inconsistências.
 */
export declare function validateLearningTrail(trail: LearningTrail): void;
//# sourceMappingURL=trails.d.ts.map