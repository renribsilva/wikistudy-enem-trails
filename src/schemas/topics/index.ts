import { z } from "zod";

export const TopicSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  keywords: z.array(z.string().min(1)).min(1),
  // Códigos das habilidades da matriz do ENEM que o tópico desenvolve.
  skills: z.array(z.string().regex(/^(LC|MT|CN|CH)_H\d{1,2}$/)).min(1),
});

export type Topic = z.infer<typeof TopicSchema>;
