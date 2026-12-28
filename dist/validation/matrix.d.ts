import type { EnemMatrix } from "../types/index.js";
import type { DeepReadonly } from "../utils/immutable.js";
/**
 * Valida estrutural e semanticamente a matriz do ENEM.
 *
 * Validação estrutural:
 * - Verifica campos obrigatórios;
 * - Verifica tipos de dados;
 * - Verifica a estrutura das áreas, competências e habilidades.
 *
 * Validação semântica:
 * - Presença das quatro áreas do conhecimento;
 * - Correspondência dos códigos das competências com suas áreas;
 * - Unicidade dos códigos das competências;
 * - Unicidade dos números das competências em cada área;
 * - Unicidade dos códigos das habilidades;
 * - Existência da competência referenciada por cada habilidade;
 * - Correspondência dos códigos das habilidades com suas áreas.
 *
 * Lança um erro caso encontre inconsistências.
 */
export declare function validateEnemMatrix(matrix: DeepReadonly<EnemMatrix>): void;
//# sourceMappingURL=matrix.d.ts.map