import { z } from "zod";
export declare const KnowledgeSkillRelationsSchema: z.ZodObject<{
    direct: z.ZodArray<z.ZodString>;
    pedagogical: z.ZodArray<z.ZodString>;
}, z.core.$strip>;
export declare const KnowledgeTopicSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    subtopics: z.ZodArray<z.ZodString>;
    skills: z.ZodObject<{
        direct: z.ZodArray<z.ZodString>;
        pedagogical: z.ZodArray<z.ZodString>;
    }, z.core.$strip>;
}, z.core.$strip>;
export declare const KnowledgeCategorySchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    description: z.ZodString;
    topics: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        subtopics: z.ZodArray<z.ZodString>;
        skills: z.ZodObject<{
            direct: z.ZodArray<z.ZodString>;
            pedagogical: z.ZodArray<z.ZodString>;
        }, z.core.$strip>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type KnowledgeSkillRelations = z.infer<typeof KnowledgeSkillRelationsSchema>;
export type KnowledgeTopic = z.infer<typeof KnowledgeTopicSchema>;
export type KnowledgeCategory = z.infer<typeof KnowledgeCategorySchema>;
//# sourceMappingURL=index.d.ts.map