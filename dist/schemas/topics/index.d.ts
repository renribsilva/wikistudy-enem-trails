import { z } from "zod";
export declare const TopicSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    keywords: z.ZodArray<z.ZodString>;
    skills: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type Topic = z.infer<typeof TopicSchema>;
//# sourceMappingURL=index.d.ts.map