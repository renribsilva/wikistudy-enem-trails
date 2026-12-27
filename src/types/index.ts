import type {
  EnemMatrix,
  LearningTrail,
} from "../schemas/index.js";

// ============================================================
// MATRIZ DE REFERÊNCIA DO ENEM
// ============================================================

export type {
  EnemAreaCode,
  EnemCompetency,
  EnemSkill,
  EnemArea,
  EnemMatrix,
} from "../schemas/index.js";

// ============================================================
// TRILHAS DE APRENDIZAGEM
// ============================================================

export type {
  LearningTrail,
  LearningModule,
  LearningUnit,
  LearningMaterialType,
  LearningMaterial,
  LearningQuestionType,
  LearningQuestionOption,
  LearningQuestion,
  LearningEvaluationCriterion,
  LearningEvaluation,
  LearningActivityType,
  LearningActivity,
} from "../schemas/index.js";

// ============================================================
// PACOTE
// ============================================================

export interface EnemTrailsPackage {
  id: string;
  name: string;
  description: string;
  version: string;
  matrix: EnemMatrix;
  trails: LearningTrail[];
}

// ============================================================
// OBJETOS DE CONHECIMENTO
// ============================================================

export type {
  KnowledgeSkillRelations,
  KnowledgeTopic,
  KnowledgeCategory,
} from "../schemas/index.js";
