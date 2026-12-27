import { z } from "zod";
// ============================================================
// CÓDIGOS DAS ÁREAS
// ============================================================
export const EnemAreaCodeSchema = z.enum([
    "LC",
    "CH",
    "CN",
    "MT",
]);
// ============================================================
// COMPETÊNCIAS
// ============================================================
export const EnemCompetencySchema = z.object({
    code: z.string().min(1),
    number: z.number().int().positive(),
    description: z.string().min(1),
});
// ============================================================
// HABILIDADES
// ============================================================
export const EnemSkillSchema = z.object({
    code: z.string().min(1),
    competence: z.number().int().positive(),
    description: z.string().min(1),
});
// ============================================================
// ÁREAS DO CONHECIMENTO
// ============================================================
export const EnemAreaSchema = z.object({
    name: z.string().min(1),
    competencies: z.array(EnemCompetencySchema),
    skills: z.array(EnemSkillSchema),
});
// ============================================================
// MATRIZ DO ENEM
// ============================================================
export const EnemMatrixSchema = z.object({
    id: z.string().min(1),
    areas: z.record(EnemAreaCodeSchema, EnemAreaSchema),
});
//# sourceMappingURL=index.js.map