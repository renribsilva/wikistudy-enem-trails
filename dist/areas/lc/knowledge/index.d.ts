import type { KnowledgeCategory, KnowledgeTopic } from "../../../types/index.js";
export declare const grammar: KnowledgeCategory;
export declare const knowledge: {
    grammar: {
        id: string;
        title: string;
        description: string;
        topics: {
            id: string;
            title: string;
            subtopics: string[];
            skills: {
                direct: string[];
                pedagogical: string[];
            };
        }[];
    };
};
export declare function getKnowledgeCategories(): KnowledgeCategory[];
export declare function getKnowledgeTopics(): KnowledgeTopic[];
export declare function getKnowledgeTopicById(id: string): KnowledgeTopic | undefined;
/**
 * Retorna os tópicos associados a uma habilidade,
 * independentemente do tipo de associação.
 */
export declare function getKnowledgeTopicsBySkill(skillCode: string): KnowledgeTopic[];
/**
 * Retorna as habilidades diretamente associadas a um tópico.
 */
export declare function getDirectKnowledgeSkills(topicId: string): {
    code: string;
    competence: number;
    description: string;
}[];
/**
 * Retorna as habilidades pedagogicamente associadas a um tópico.
 */
export declare function getPedagogicalKnowledgeSkills(topicId: string): {
    code: string;
    competence: number;
    description: string;
}[];
/**
 * Retorna todas as habilidades associadas a um tópico.
 */
export declare function getKnowledgeSkills(topicId: string): {
    code: string;
    competence: number;
    description: string;
}[];
//# sourceMappingURL=index.d.ts.map