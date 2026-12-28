// ============================================================
// MATRIZ DO ENEM
// ============================================================

export * from "./matrix/index.js";

// ============================================================
// TIPOS
// ============================================================

export type * from "./types/index.js";

// ============================================================
// SCHEMAS
// ============================================================

export {
  ConceptSchema,
  PcnCompetencySchema,
  ConceptTopicSchema,
  ModuleSchema,
  ThemeSchema,
  ThematicUnitSchema,
  ThematicUnitTopicSchema,
} from "./schemas/index.js";

export type {
  Concept,
  PcnCompetency,
  ConceptTopic,
  Module,
  Theme,
  ThematicUnit,
  ThematicUnitTopic,
} from "./schemas/index.js";

// ============================================================
// VALIDAÇÃO
// ============================================================

export {
  validateAllData,
  validateEnemMatrix,
} from "./validation/index.js";

// ============================================================
// CONCEITOS (PCN+)
// ============================================================

export { linguagensConcepts } from "./concepts/lc.js";

export {
  lcConceptTopics,
  linguagensTopicList,
  signosTopicList,
} from "./concept-topics/index.js";

// ============================================================
// LEARNING CONTENT
// ============================================================

export {
  linguagensModule,
  linguagensThemes,
  linguagensThematicUnits,
  linguagensThematicUnitTopics,
} from "./learning-content/index.js";

// ============================================================
// COBERTURA E PROGRESSO
// ============================================================

export {
  getSkillCoverage,
  getCompetencyCoverage,
  getThemeCoverage,
} from "./progress/index.js";

export type {
  SkillCoverage,
  CompetencyCoverage,
  ThemeCoverage,
} from "./progress/index.js";

// ============================================================
// CONSULTAS — CONCEITOS
// ============================================================

export {
  getConcepts,
  getConceptById,
  getConceptTopics,
  getConceptTopicsByConcept,
  getConceptTopicById,
  getConceptByTopic,
} from "./queries/index.js";

// ============================================================
// CONSULTAS — LEARNING CONTENT
// ============================================================

export {
  getModules,
  getModuleById,
  getThemes,
  getThemeById,
  getThemesByModule,
  getThematicUnits,
  getThematicUnitById,
  getThematicUnitsByTheme,
  getThematicUnitTopics,
  getThematicUnitTopicById,
  getThematicUnitTopicsByUnit,
  getThematicUnitTopicsByTheme,
  getThemeByThematicUnitTopic,
} from "./queries/index.js";
