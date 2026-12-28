import type { EnemAreaCode } from "../../types/index.js";
export declare function getAreas(): {
    code: EnemAreaCode;
    name: string;
}[];
/** Retorna `undefined` quando o código não é de uma área. */
export declare function getArea(code: EnemAreaCode): {
    readonly name: string;
    readonly competencies: readonly {
        readonly code: string;
        readonly number: number;
        readonly description: string;
    }[];
    readonly skills: readonly {
        readonly code: string;
        readonly competence: number;
        readonly description: string;
    }[];
} | undefined;
//# sourceMappingURL=index.d.ts.map