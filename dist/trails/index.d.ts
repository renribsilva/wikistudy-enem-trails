import type { EnemAreaCode, LearningTrail, LearningModule, LearningUnit, LearningActivity } from "../types/index.js";
export declare const trails: LearningTrail[];
export declare function getTrails(): LearningTrail[];
export declare function getTrailById(id: string): LearningTrail | undefined;
export declare function getTrailsByArea(area: EnemAreaCode): LearningTrail[];
export declare function getTrailsByCompetence(area: EnemAreaCode, competence: number): LearningTrail[];
export declare function getTrailsBySkill(skillCode: string): LearningTrail[];
export declare function getModules(): LearningModule[];
export declare function getModulesByTrail(trailId: string): LearningModule[];
export declare function getModuleById(id: string): LearningModule | undefined;
export declare function getModuleBySkill(skillCode: string): LearningModule | undefined;
export declare function getUnits(): LearningUnit[];
export declare function getUnitsByModule(moduleId: string): LearningUnit[];
export declare function getUnitById(id: string): LearningUnit | undefined;
export declare function getActivities(): LearningActivity[];
export declare function getActivitiesByUnit(unitId: string): LearningActivity[];
export declare function getActivityById(id: string): LearningActivity | undefined;
//# sourceMappingURL=index.d.ts.map