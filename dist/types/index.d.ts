import type { EnemMatrix, LearningTrail } from "../schemas/index.js";
export type { EnemAreaCode, EnemCompetency, EnemSkill, EnemArea, EnemMatrix, } from "../schemas/index.js";
export type { LearningTrail, LearningModule, LearningUnit, LearningMaterialType, LearningMaterial, LearningQuestionType, LearningQuestionOption, LearningQuestion, LearningEvaluationCriterion, LearningEvaluation, LearningActivityType, LearningActivity, } from "../schemas/index.js";
export interface EnemTrailsPackage {
    id: string;
    name: string;
    description: string;
    version: string;
    matrix: EnemMatrix;
    trails: LearningTrail[];
}
export type { KnowledgeSkillRelations, KnowledgeTopic, KnowledgeCategory, } from "../schemas/index.js";
//# sourceMappingURL=index.d.ts.map