import { knowledge as linguagensKnowledge } from "./lc/knowledge/index.js";
import { knowledge as humanSciencesKnowledge } from "./ch/knowledge/index.js";

import type { KnowledgeCategory } from "../types/index.js";

/**
 * Reúne os objetos de conhecimento de todas as áreas do ENEM.
 */
export const knowledgeByArea = {
  LC: linguagensKnowledge,
  CH: humanSciencesKnowledge,
};

/**
 * Retorna todas as categorias de conhecimento do pacote,
 * independentemente da área.
 */
export function getKnowledgeCategories(): KnowledgeCategory[] {
  return Object.values(knowledgeByArea).flatMap(
    (areaKnowledge) => Object.values(areaKnowledge)
  );
}
