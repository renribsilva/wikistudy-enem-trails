import { z } from "zod";
export declare const ThemeSchema: z.ZodObject<{
    id: z.ZodString;
    moduleId: z.ZodString;
    title: z.ZodString;
    order: z.ZodNumber;
    prerequisiteConceptIds: z.ZodArray<z.ZodString>;
}, z.core.$strict>;
export type Theme = z.infer<typeof ThemeSchema>;
//# sourceMappingURL=themes.d.ts.map