import type { Concept } from "../schemas/concepts/index.js";
import type { Topic } from "../schemas/topics/index.js";
import type { EnemAreaCode } from "../types/index.js";
export type ConceptWithTopics = {
    concept: Concept;
    /** Apenas os tópicos do conceito que desenvolvem a competência. */
    topics: Topic[];
};
/**
 * Conceitos com pelo menos um tópico ligado a uma habilidade da competência.
 * Retorna uma lista vazia quando a competência não existe ou não há conteúdo.
 */
export declare function getConceptsByCompetency(area: EnemAreaCode, competence: number): ConceptWithTopics[];
//# sourceMappingURL=index.d.ts.map