// ============================================================
// MATRIZ DO ENEM
// ============================================================
export * from "./matrix/index.js";
// ============================================================
// VALIDAÇÃO — API PÚBLICA
// ============================================================
export { validateAllData, validateEnemMatrix, } from "./validation/index.js";
// ============================================================
// CONCEITOS (PCN+)
// ============================================================
export { linguagensConcepts } from "./concepts/lc.js";
export { ConceptSchema, PcnCompetencySchema } from "./schemas/concepts/index.js";
export { lcTopics } from "./concept-topics/index.js";
export { TopicSchema } from "./schemas/topics/index.js";
// ============================================================
// COBERTURA
// ============================================================
export { getConceptCoverage, getSkillCoverage, getCompetencyCoverage, } from "./progress/index.js";
// ============================================================
// CONSULTAS
// ============================================================
export { getConcepts, getTopics, getConceptById, getTopicsByConcept, getTopicById, getConceptByTopic, getConceptsBySkill, getConceptsByCompetency, getSkillsByConcept, } from "./queries/index.js";
//# sourceMappingURL=index.js.map