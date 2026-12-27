import { z } from "zod";
export declare const EnemAreaCodeSchema: z.ZodEnum<{
    CH: "CH";
    CN: "CN";
    LC: "LC";
    MT: "MT";
}>;
export declare const EnemCompetencySchema: z.ZodObject<{
    code: z.ZodString;
    number: z.ZodNumber;
    description: z.ZodString;
}, z.core.$strip>;
export declare const EnemSkillSchema: z.ZodObject<{
    code: z.ZodString;
    competence: z.ZodNumber;
    description: z.ZodString;
}, z.core.$strip>;
export declare const EnemAreaSchema: z.ZodObject<{
    name: z.ZodString;
    competencies: z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        number: z.ZodNumber;
        description: z.ZodString;
    }, z.core.$strip>>;
    skills: z.ZodArray<z.ZodObject<{
        code: z.ZodString;
        competence: z.ZodNumber;
        description: z.ZodString;
    }, z.core.$strip>>;
}, z.core.$strip>;
export declare const EnemMatrixSchema: z.ZodObject<{
    id: z.ZodString;
    areas: z.ZodRecord<z.ZodEnum<{
        CH: "CH";
        CN: "CN";
        LC: "LC";
        MT: "MT";
    }>, z.ZodObject<{
        name: z.ZodString;
        competencies: z.ZodArray<z.ZodObject<{
            code: z.ZodString;
            number: z.ZodNumber;
            description: z.ZodString;
        }, z.core.$strip>>;
        skills: z.ZodArray<z.ZodObject<{
            code: z.ZodString;
            competence: z.ZodNumber;
            description: z.ZodString;
        }, z.core.$strip>>;
    }, z.core.$strip>>;
}, z.core.$strip>;
export type EnemAreaCode = z.infer<typeof EnemAreaCodeSchema>;
export type EnemCompetency = z.infer<typeof EnemCompetencySchema>;
export type EnemSkill = z.infer<typeof EnemSkillSchema>;
export type EnemArea = z.infer<typeof EnemAreaSchema>;
export type EnemMatrix = z.infer<typeof EnemMatrixSchema>;
//# sourceMappingURL=index.d.ts.map