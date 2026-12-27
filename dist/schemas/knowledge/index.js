import { z } from "zod";
export const KnowledgeSkillRelationsSchema = z.object({
    direct: z.array(z.string().regex(/^(LC|CH|CN|MT)_H\d+$/)),
    pedagogical: z.array(z.string().regex(/^(LC|CH|CN|MT)_H\d+$/)),
});
export const KnowledgeTopicSchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    subtopics: z.array(z.string().min(1)),
    skills: KnowledgeSkillRelationsSchema,
});
export const KnowledgeCategorySchema = z.object({
    id: z.string().min(1),
    title: z.string().min(1),
    description: z.string().min(1),
    topics: z.array(KnowledgeTopicSchema),
});
//# sourceMappingURL=index.js.map