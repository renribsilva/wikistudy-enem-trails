import { z } from "zod";
export declare const PcnCompetencySchema: z.ZodEnum<{
    "Contextualiza\u00E7\u00E3o Sociocultural": "Contextualização Sociocultural";
    "Investiga\u00E7\u00E3o e Compreens\u00E3o": "Investigação e Compreensão";
    "Representa\u00E7\u00E3o e Comunica\u00E7\u00E3o": "Representação e Comunicação";
}>;
export declare const ConceptSchema: z.ZodObject<{
    id: z.ZodString;
    title: z.ZodString;
    pcnCompetency: z.ZodEnum<{
        "Contextualiza\u00E7\u00E3o Sociocultural": "Contextualização Sociocultural";
        "Investiga\u00E7\u00E3o e Compreens\u00E3o": "Investigação e Compreensão";
        "Representa\u00E7\u00E3o e Comunica\u00E7\u00E3o": "Representação e Comunicação";
    }>;
}, z.core.$strict>;
export type PcnCompetency = z.infer<typeof PcnCompetencySchema>;
export type Concept = z.infer<typeof ConceptSchema>;
//# sourceMappingURL=index.d.ts.map