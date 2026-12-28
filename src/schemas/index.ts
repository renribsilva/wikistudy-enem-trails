// ============================================================
// MATRIZ DO ENEM
// ============================================================

export {
  EnemAreaCodeSchema,
  EnemCompetencySchema,
  EnemSkillSchema,
  EnemAreaSchema,
  EnemMatrixSchema,
} from "./matrix/index.js";

export type {
  EnemAreaCode,
  EnemCompetency,
  EnemSkill,
  EnemArea,
  EnemMatrix,
} from "./matrix/index.js";

// ============================================================
// CONCEITOS
// ============================================================

export {
  PcnCompetencySchema,
  ConceptSchema,
} from "./concepts/index.js";

export type {
  PcnCompetency,
  Concept,
} from "./concepts/index.js";

// ============================================================
// TÓPICOS DE CONCEITOS
// ============================================================

export {
  ConceptTopicSchema,
} from "./concept-topics/index.js";

export type {
  ConceptTopic,
} from "./concept-topics/index.js";

// ============================================================
// LEARNING CONTENT — MODULES
// ============================================================

export {
  ModuleSchema,
} from "./learning-content/modules.js";

export type {
  Module,
} from "./learning-content/modules.js";

// ============================================================
// LEARNING CONTENT — THEMES
// ============================================================

export {
  ThemeSchema,
} from "./learning-content/themes.js";

export type {
  Theme,
} from "./learning-content/themes.js";

// ============================================================
// LEARNING CONTENT — THEMATIC UNITS
// ============================================================

export {
  ThematicUnitSchema,
} from "./learning-content/thematic-units.js";

export type {
  ThematicUnit,
} from "./learning-content/thematic-units.js";

// ============================================================
// LEARNING CONTENT — THEMATIC UNIT TOPICS
// ============================================================

export {
  ThematicUnitTopicSchema,
} from "./learning-content/thematic-unit-topics.js";

export type {
  ThematicUnitTopic,
} from "./learning-content/thematic-unit-topics.js";
