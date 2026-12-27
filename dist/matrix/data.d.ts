export declare const enemMatrix: {
    id: string;
    areas: Record<"CH" | "CN" | "LC" | "MT", {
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
    }>;
};
export default enemMatrix;
//# sourceMappingURL=data.d.ts.map