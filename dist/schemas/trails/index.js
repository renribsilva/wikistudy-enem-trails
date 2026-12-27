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
//# sourceMappingURL=index.js.map