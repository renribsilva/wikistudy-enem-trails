import { z } from "zod";

export const ModuleSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  order: z.number().int().positive(),
});

export type Module = z.infer<
  typeof ModuleSchema
>;
