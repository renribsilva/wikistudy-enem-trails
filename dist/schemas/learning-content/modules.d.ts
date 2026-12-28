import { z } from "zod";
export declare const ModuleSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    order: z.ZodNumber;
}, z.core.$strict>;
export type Module = z.infer<typeof ModuleSchema>;
//# sourceMappingURL=modules.d.ts.map