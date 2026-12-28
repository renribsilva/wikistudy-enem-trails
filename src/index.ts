// ============================================================
// MATRIZ DO ENEM
// ============================================================

export * from "./matrix/index.js";

// ============================================================
// TRILHAS DE APRENDIZAGEM
// ============================================================

export * from "./trails/index.js";

// ============================================================
// TIPOS
// ============================================================

export type * from "./types/index.js";

// ============================================================
// VALIDAÇÃO — API PÚBLICA
// ============================================================

export {
  validateAllData,
  validateEnemMatrix,
  validateLearningTrail,
} from "./validation/index.js";

// ============================================================
// CONCEITOS (PCN+)
// ============================================================

export { linguagensConcepts } from "./concepts/lc.js";
export { ConceptSchema, PcnCompetencySchema } from "./schemas/concepts/index.js";
export type { Concept, PcnCompetency } from "./schemas/concepts/index.js";

export { lcTopics } from "./topics/index.js";
export { TopicSchema } from "./schemas/topics/index.js";
export type { Topic } from "./schemas/topics/index.js";
