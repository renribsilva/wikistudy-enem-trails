import { z } from "zod";

export const ThematicUnitTopicSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  thematicUnitId: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  keywords: z.array(z.string().min(1)).min(1),
  skills: z.array(
    z.string().regex(/^(LC|MT|CN|CH)_H\d{1,2}$/)
  ).min(1),
  order: z.number().int().positive(),
});

export type ThematicUnitTopic = z.infer<
  typeof ThematicUnitTopicSchema
>;
