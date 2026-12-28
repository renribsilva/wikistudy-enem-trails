import { z } from "zod";
export declare const ConceptTopicSchema: z.ZodObject<{
    id: z.ZodString;
    conceptId: z.ZodString;
    title: z.ZodString;
    keywords: z.ZodArray<z.ZodString>;
    order: z.ZodNumber;
}, z.core.$strict>;
export type ConceptTopic = z.infer<typeof ConceptTopicSchema>;
//# sourceMappingURL=index.d.ts.map