import { z } from "zod";
export declare const ThematicUnitTopicSchema: z.ZodObject<{
    id: z.ZodString;
    thematicUnitId: z.ZodString;
    title: z.ZodString;
    keywords: z.ZodArray<z.ZodString>;
    skills: z.ZodArray<z.ZodString>;
    order: z.ZodNumber;
    minStudyMinutes: z.ZodUnion<readonly [z.ZodLiteral<15>, z.ZodLiteral<30>, z.ZodLiteral<45>, z.ZodLiteral<60>]>;
}, z.core.$strict>;
export type ThematicUnitTopic = z.infer<typeof ThematicUnitTopicSchema>;
//# sourceMappingURL=thematic-unit-topics.d.ts.map