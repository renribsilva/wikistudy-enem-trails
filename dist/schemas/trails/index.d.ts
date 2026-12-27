import { z } from "zod";
export declare const LearningTopicSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    keywords: z.ZodDefault<z.ZodArray<z.ZodString>>;
}, z.core.$strip>;
export declare const LearningUnitSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    topics: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        keywords: z.ZodDefault<z.ZodArray<z.ZodString>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const LearningModuleSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    skills: z.ZodArray<z.ZodString>;
    units: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        topics: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            keywords: z.ZodDefault<z.ZodArray<z.ZodString>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const LearningTrailSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    area: z.ZodEnum<{
        CH: "CH";
        CN: "CN";
        LC: "LC";
        MT: "MT";
    }>;
    competencies: z.ZodArray<z.ZodNumber>;
    skills: z.ZodArray<z.ZodString>;
    modules: z.ZodArray<z.ZodObject<{
        id: z.ZodString;
        title: z.ZodString;
        skills: z.ZodArray<z.ZodString>;
        units: z.ZodArray<z.ZodObject<{
            id: z.ZodString;
            title: z.ZodString;
            topics: z.ZodArray<z.ZodObject<{
                id: z.ZodString;
                title: z.ZodString;
                keywords: z.ZodDefault<z.ZodArray<z.ZodString>>;
            }, z.core.$strip>>;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type LearningTopic = z.infer<typeof LearningTopicSchema>;
export type LearningUnit = z.infer<typeof LearningUnitSchema>;
export type LearningModule = z.infer<typeof LearningModuleSchema>;
export type LearningTrail = z.infer<typeof LearningTrailSchema>;
//# sourceMappingURL=index.d.ts.map