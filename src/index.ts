// ============================================================
// MATRIZ DO ENEM
// ============================================================

export * from "./matrix/index.js";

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

// ============================================================
// COBERTURA
// ============================================================

export {
  getConceptCoverage,
  getSkillCoverage,
  getCompetencyCoverage,
} from "./progress/index.js";
export type { ConceptCoverage, SkillCoverage, CompetencyCoverage } from "./progress/index.js";

// ============================================================
// CONSULTAS
// ============================================================

export {
  getConcepts,
  getTopics,
  getConceptById,
  getTopicsByConcept,
  getTopicById,
  getConceptByTopic,
  getConceptsBySkill,
  getConceptsByCompetency,
  getSkillsByConcept,
} from "./queries/index.js";
export type { ConceptWithTopics } from "./queries/index.js";
