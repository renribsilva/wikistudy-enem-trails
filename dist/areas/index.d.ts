import type { KnowledgeCategory } from "../types/index.js";
/**
 * Reúne os objetos de conhecimento de todas as áreas do ENEM.
 */
export declare const knowledgeByArea: {
    LC: {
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
    CH: {
        identities: {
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
        geography: {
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
        institutions: {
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
        work: {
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
        citizenship: {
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
        environment: {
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
};
/**
 * Retorna todas as categorias de conhecimento do pacote,
 * independentemente da área.
 */
export declare function getKnowledgeCategories(): KnowledgeCategory[];
//# sourceMappingURL=index.d.ts.map