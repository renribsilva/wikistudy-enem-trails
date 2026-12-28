import { z } from "zod";

export const ConceptTopicSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  conceptId: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  keywords: z.array(z.string().min(1)).min(1),
  order: z.number().int().positive(),
});

export type ConceptTopic = z.infer<
  typeof ConceptTopicSchema
>;
