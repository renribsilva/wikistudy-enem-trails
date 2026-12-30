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
  PcnCompetencySchema,
  ModuleSchema,
  ThemeSchema,
  ThematicUnitSchema,
  ThematicUnitTopicSchema,
} from "./schemas/index.js";

export type {
  PcnCompetency,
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
// LEARNING CONTENT
// ============================================================

export * from "./learning-content/lc/index.js";

// ============================================================
// COBERTURA E PROGRESSO
// ============================================================

export {
  getSkillCoverage,
  getCompetencyCoverage,
  getThemeCoverage,
  getStudyTime,
} from "./progress/index.js";

export type {
  SkillCoverage,
  CompetencyCoverage,
  ThemeCoverage,
  ForeignLanguage,
  StudyTimeFilter,
} from "./progress/index.js";

// ============================================================
// PLANEJAMENTO
// ============================================================

export { getSchedulableUnits } from "./schedule/index.js";

export type {
  SchedulableUnit,
  SchedulableUnitsFilter,
} from "./schedule/index.js";

// ============================================================
// METADADOS
// ============================================================

export { getMetadata } from "./metadata/index.js";

export type {
  Metadata,
  ModuleMetadata,
  ThemeMetadata,
  UnitMetadata,
} from "./metadata/index.js";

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
  getPrerequisiteUnits,
} from "./queries/index.js";
