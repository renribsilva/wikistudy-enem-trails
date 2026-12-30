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
  // Estimativa do tempo mínimo para o primeiro estudo, sem revisões.
  minStudyMinutes: z.union([z.literal(15), z.literal(30), z.literal(45), z.literal(60)]),
});

export type ThematicUnitTopic = z.infer<
  typeof ThematicUnitTopicSchema
>;
