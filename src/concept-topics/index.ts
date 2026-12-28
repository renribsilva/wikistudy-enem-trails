import { lcConceptIds } from "../ids/lc.js";
import { deepFreeze } from "../utils/immutable.js";

import type { ConceptTopic } from "../schemas/index.js";

import { linguagensTopicList } from "./linguagens.js";
import { signosTopicList } from "./signos.js";

// ============================================================
// TÓPICOS DE CONCEITOS
// ============================================================

export const lcConceptTopics: Record<string, ConceptTopic[]> = {
  [lcConceptIds.linguagens]: linguagensTopicList,
  [lcConceptIds.signos]: signosTopicList,
};

deepFreeze(lcConceptTopics);

// ============================================================
// EXPORTAÇÕES
// ============================================================

export { linguagensTopicList, signosTopicList };
