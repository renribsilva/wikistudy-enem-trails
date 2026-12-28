import { z } from "zod";
export declare const ThematicUnitTopicSchema: z.ZodObject<{
    id: z.ZodString;
    thematicUnitId: z.ZodString;
    title: z.ZodString;
    keywords: z.ZodArray<z.ZodString>;
    skills: z.ZodArray<z.ZodString>;
    order: z.ZodNumber;
}, z.core.$strict>;
export type ThematicUnitTopic = z.infer<typeof ThematicUnitTopicSchema>;
//# sourceMappingURL=thematic-unit-topics.d.ts.map