import { z } from "zod";

// Competências do PCN+ (não confundir com as competências da matriz do ENEM).
export const PcnCompetencySchema = z.enum([
  "Representação e Comunicação",
  "Investigação e Compreensão",
  "Contextualização Sociocultural",
]);

export const ConceptSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  pcnCompetency: PcnCompetencySchema,
});

export type PcnCompetency = z.infer<typeof PcnCompetencySchema>;
export type Concept = z.infer<typeof ConceptSchema>;
