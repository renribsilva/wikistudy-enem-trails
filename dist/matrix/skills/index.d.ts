import type { EnemAreaCode } from "../../types/index.js";
export declare function getSkills(areaCode: EnemAreaCode): {
    code: string;
    competence: number;
    description: string;
}[];
export declare function getSkillsByCompetence(areaCode: EnemAreaCode, competence: number): {
    code: string;
    competence: number;
    description: string;
}[];
export declare function getSkillByCode(code: string): {
    code: string;
    competence: number;
    description: string;
} | undefined;
//# sourceMappingURL=index.d.ts.map