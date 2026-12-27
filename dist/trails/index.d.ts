import type { EnemAreaCode, LearningTrail, LearningModule, LearningUnit } from "../types/index.js";
type DeepReadonly<T> = T extends (...args: never[]) => unknown ? T : T extends readonly (infer U)[] ? readonly DeepReadonly<U>[] : T extends object ? {
    readonly [K in keyof T]: DeepReadonly<T[K]>;
} : T;
export type ReadonlyLearningTrail = DeepReadonly<LearningTrail>;
export type ReadonlyLearningModule = DeepReadonly<LearningModule>;
export type ReadonlyLearningUnit = DeepReadonly<LearningUnit>;
export declare const trails: readonly ReadonlyLearningTrail[];
export declare function getTrails(): readonly ReadonlyLearningTrail[];
export declare function getTrailById(id: string): ReadonlyLearningTrail | undefined;
export declare function getTrailsByArea(area: EnemAreaCode): readonly ReadonlyLearningTrail[];
export declare function getTrailsByCompetence(area: EnemAreaCode, competence: number): readonly ReadonlyLearningTrail[];
export declare function getTrailsBySkill(skillCode: string): readonly ReadonlyLearningTrail[];
export declare function getModules(): readonly ReadonlyLearningModule[];
export declare function getModulesByTrail(trailId: string): readonly ReadonlyLearningModule[];
export declare function getModuleById(id: string): ReadonlyLearningModule | undefined;
export declare function getModuleBySkill(skillCode: string): ReadonlyLearningModule | undefined;
export declare function getUnits(): readonly ReadonlyLearningUnit[];
export declare function getUnitsByModule(moduleId: string): readonly ReadonlyLearningUnit[];
export declare function getUnitById(id: string): ReadonlyLearningUnit | undefined;
export {};
//# sourceMappingURL=index.d.ts.map