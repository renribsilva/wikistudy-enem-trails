// ============================================================
// OBJETOS DE CONHECIMENTO
// ============================================================

export {
  KnowledgeSkillRelationsSchema,
  KnowledgeTopicSchema,
  KnowledgeCategorySchema,
} from "./knowledge/index.js";

export type {
  KnowledgeSkillRelations,
  KnowledgeTopic,
  KnowledgeCategory,
} from "./knowledge/index.js";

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
// TRILHAS DE APRENDIZAGEM
// ============================================================

export {
  LearningMaterialTypeSchema,
  LearningMaterialSchema,
  LearningQuestionTypeSchema,
  LearningQuestionOptionSchema,
  LearningQuestionSchema,
  LearningEvaluationCriterionSchema,
  LearningEvaluationSchema,
  LearningActivityTypeSchema,
  LearningActivitySchema,
  LearningUnitSchema,
  LearningModuleSchema,
  LearningTrailSchema,
} from "./trails/index.js";

export type {
  LearningMaterialType,
  LearningMaterial,
  LearningQuestionType,
  LearningQuestionOption,
  LearningQuestion,
  LearningEvaluationCriterion,
  LearningEvaluation,
  LearningActivityType,
  LearningActivity,
  LearningUnit,
  LearningModule,
  LearningTrail,
} from "./trails/index.js";
