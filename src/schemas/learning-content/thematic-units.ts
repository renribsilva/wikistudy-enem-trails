import { z } from "zod";

export const ThematicUnitSchema = z.strictObject({
  id: z.string().regex(/^[0-9a-f]{8}$/),
  themeId: z.string().regex(/^[0-9a-f]{8}$/),
  title: z.string().min(1),
  order: z.number().int().positive(),
  // "PCN": unidade da tabela do PCN+. "autor": acrescentada pelo autor do pacote.
  source: z.enum(["PCN", "autor"]),
  // Só nas unidades que valem para um idioma de língua estrangeira.
  language: z.enum(["en", "es"]).optional(),
  // Só nas unidades sem tópicos, que são os pré-requisitos.
  minStudyMinutes: z.literal(15).optional(),
  // Unidades de conceitos que o estudante deve ver antes.
  prerequisiteUnitIds: z.array(z.string().regex(/^[0-9a-f]{8}$/)).optional(),
});

export type ThematicUnit = z.infer<
  typeof ThematicUnitSchema
>;
