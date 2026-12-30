import { z } from "zod";
export declare const ThematicUnitSchema: z.ZodObject<{
    id: z.ZodString;
    themeId: z.ZodString;
    title: z.ZodString;
    order: z.ZodNumber;
    source: z.ZodEnum<{
        PCN: "PCN";
        autor: "autor";
    }>;
    language: z.ZodOptional<z.ZodEnum<{
        en: "en";
        es: "es";
    }>>;
    minStudyMinutes: z.ZodOptional<z.ZodLiteral<15>>;
    prerequisiteUnitIds: z.ZodOptional<z.ZodArray<z.ZodString>>;
}, z.core.$strict>;
export type ThematicUnit = z.infer<typeof ThematicUnitSchema>;
//# sourceMappingURL=thematic-units.d.ts.map