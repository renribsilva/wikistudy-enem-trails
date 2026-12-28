import { z } from "zod";
export declare const ThematicUnitSchema: z.ZodObject<{
    id: z.ZodString;
    themeId: z.ZodString;
    title: z.ZodString;
    order: z.ZodNumber;
}, z.core.$strict>;
export type ThematicUnit = z.infer<typeof ThematicUnitSchema>;
//# sourceMappingURL=thematic-units.d.ts.map