import type { EnemAreaCode } from "../../types/index.js";
export declare function getAreas(): {
    code: EnemAreaCode;
    name: string;
}[];
export declare function getArea(code: EnemAreaCode): {
    name: string;
    competencies: {
        code: string;
        number: number;
        description: string;
    }[];
    skills: {
        code: string;
        competence: number;
        description: string;
    }[];
};
//# sourceMappingURL=index.d.ts.map