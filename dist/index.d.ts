export * from "./matrix/index.js";
export type * from "./types/index.js";
export { validateAllData, validateEnemMatrix, } from "./validation/index.js";
export { linguagensConcepts } from "./concepts/lc.js";
export { ConceptSchema, PcnCompetencySchema } from "./schemas/concepts/index.js";
export type { Concept, PcnCompetency } from "./schemas/concepts/index.js";
export { lcTopics } from "./topics/index.js";
export { TopicSchema } from "./schemas/topics/index.js";
export type { Topic } from "./schemas/topics/index.js";
export { getSkillCoverage, getCompetencyCoverage } from "./progress/index.js";
export type { SkillCoverage, CompetencyCoverage } from "./progress/index.js";
export { getConceptsByCompetency } from "./queries/index.js";
export type { ConceptWithTopics } from "./queries/index.js";
//# sourceMappingURL=index.d.ts.map