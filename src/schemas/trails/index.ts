import { z } from "zod";

// ============================================================
// MATERIAIS DE APRENDIZAGEM
// ============================================================

export const LearningMaterialTypeSchema = z.enum([
  "text",
  "image",
  "audio",
  "video",
  "document",
  "link",
]);

export const LearningMaterialSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  type: LearningMaterialTypeSchema,
  description: z.string().optional(),
  content: z.string().optional(),
  url: z.string().optional(),
  source: z.string().optional(),
  alt: z.string().optional(),
});

// ============================================================
// QUESTÕES
// ============================================================

export const LearningQuestionTypeSchema = z.enum([
  "open",
  "single_choice",
  "multiple_choice",
  "true_false",
]);

export const LearningQuestionOptionSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
});

export const LearningQuestionSchema = z.object({
  id: z.string().min(1),
  type: LearningQuestionTypeSchema,
  statement: z.string().min(1),
  context: z.string().optional(),
  options: z.array(LearningQuestionOptionSchema).optional(),
  correctAnswers: z.array(z.string()).optional(),
  expectedAnswer: z.string().optional(),
  explanation: z.string().optional(),
  skills: z.array(z.string()).optional(),
});

// ============================================================
// AVALIAÇÃO
// ============================================================

export const LearningEvaluationCriterionSchema = z.object({
  id: z.string().min(1),
  description: z.string().min(1),
  indicators: z.array(z.string()).optional(),
});

export const LearningEvaluationSchema = z.object({
  criteria: z.array(LearningEvaluationCriterionSchema),
  expectedEvidence: z.array(z.string()).optional(),
  passingScore: z.number().optional(),
});

// ============================================================
// ATIVIDADES
// ============================================================

export const LearningActivityTypeSchema = z.enum([
  "lesson",
  "exercise",
  "question",
  "practice",
  "assessment",
]);

export const LearningActivitySchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  type: LearningActivityTypeSchema,
  content: z.string().optional(),
  instructions: z.array(z.string()).optional(),
  materials: z.array(LearningMaterialSchema).optional(),
  questions: z.array(LearningQuestionSchema).optional(),
  evaluation: LearningEvaluationSchema.optional(),
  skills: z.array(z.string()).optional(),
});

// ============================================================
// UNIDADES
// ============================================================

export const LearningUnitSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  content: z.string(),
  objectives: z.array(z.string()),
  activities: z.array(LearningActivitySchema),
});

// ============================================================
// MÓDULOS
// ============================================================

export const LearningModuleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  objectives: z.array(z.string()),
  skills: z.array(z.string()),
  units: z.array(LearningUnitSchema),
});

// ============================================================
// TRILHAS DE APRENDIZAGEM
// ============================================================

export const LearningTrailSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  description: z.string().min(1),
  area: z.enum(["LC", "CH", "CN", "MT"]),
  objectives: z.array(z.string()),
  competencies: z.array(z.number().int().positive()),
  skills: z.array(z.string()),
  modules: z.array(LearningModuleSchema),
});

// ============================================================
// TIPOS INFERIDOS
// ============================================================

export type LearningMaterialType = z.infer<
  typeof LearningMaterialTypeSchema
>;

export type LearningMaterial = z.infer<
  typeof LearningMaterialSchema
>;

export type LearningQuestionType = z.infer<
  typeof LearningQuestionTypeSchema
>;

export type LearningQuestionOption = z.infer<
  typeof LearningQuestionOptionSchema
>;

export type LearningQuestion = z.infer<
  typeof LearningQuestionSchema
>;

export type LearningEvaluationCriterion = z.infer<
  typeof LearningEvaluationCriterionSchema
>;

export type LearningEvaluation = z.infer<
  typeof LearningEvaluationSchema
>;

export type LearningActivityType = z.infer<
  typeof LearningActivityTypeSchema
>;

export type LearningActivity = z.infer<
  typeof LearningActivitySchema
>;

export type LearningUnit = z.infer<
  typeof LearningUnitSchema
>;

export type LearningModule = z.infer<
  typeof LearningModuleSchema
>;

export type LearningTrail = z.infer<
  typeof LearningTrailSchema
>;
