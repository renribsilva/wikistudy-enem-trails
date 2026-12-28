import { z } from "zod";

export const ThemeSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  moduleId: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  order: z.number().int().positive(),
  prerequisiteConceptIds: z.array(
    z.string().regex(/^[0-9a-f]{8}$/)
  ),
});

export type Theme = z.infer<
  typeof ThemeSchema
>;
