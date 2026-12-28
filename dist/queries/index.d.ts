import type { Concept } from "../schemas/concepts/index.js";
import type { Topic } from "../schemas/topics/index.js";
import type { EnemAreaCode } from "../types/index.js";
export type ConceptWithTopics = {
    concept: Concept;
    /** Apenas os tópicos do conceito que atendem à consulta. */
    topics: Topic[];
};
/** Sem `area`, retorna os conceitos de todas as áreas. */
export declare function getConcepts(area?: EnemAreaCode): readonly Concept[];
/** Sem `area`, retorna os tópicos de todas as áreas. */
export declare function getTopics(area?: EnemAreaCode): readonly Topic[];
export declare function getConceptById(id: string): Concept | undefined;
export declare function getTopicsByConcept(conceptId: string): readonly Topic[];
export declare function getTopicById(id: string): Topic | undefined;
/** Conceito ao qual o tópico pertence. */
export declare function getConceptByTopic(topicId: string): Concept | undefined;
/** Conceitos com pelo menos um tópico ligado à habilidade. */
export declare function getConceptsBySkill(skillCode: string): ConceptWithTopics[];
/** Conceitos com pelo menos um tópico ligado à competência do ENEM. */
export declare function getConceptsByCompetency(area: EnemAreaCode, competence: number): ConceptWithTopics[];
/** Habilidades desenvolvidas pelo conceito, na ordem da matriz. */
export declare function getSkillsByConcept(conceptId: string): {
    readonly code: string;
    readonly competence: number;
    readonly description: string;
}[];
//# sourceMappingURL=index.d.ts.map