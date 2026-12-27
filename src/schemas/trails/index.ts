import { z } from "zod";

// ============================================================
// TÓPICOS
// ============================================================

export const LearningTopicSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  keywords: z.array(z.string().min(1)).default([]),
});

// ============================================================
// UNIDADES
// ============================================================

export const LearningUnitSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  topics: z.array(LearningTopicSchema),
});

// ============================================================
// MÓDULOS
// ============================================================

export const LearningModuleSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  skills: z.array(z.string()),
  units: z.array(LearningUnitSchema),
});

// ============================================================
// TRILHAS DE APRENDIZAGEM
// ============================================================

export const LearningTrailSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  area: z.enum(["LC", "CH", "CN", "MT"]),
  competencies: z.array(z.number().int().positive()),
  skills: z.array(z.string()),
  modules: z.array(LearningModuleSchema),
});

// ============================================================
// TIPOS INFERIDOS
// ============================================================

export type LearningTopic = z.infer<
  typeof LearningTopicSchema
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
