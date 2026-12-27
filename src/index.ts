// ============================================================
// MATRIZ DO ENEM
// ============================================================

export * from "./matrix/index.js";

// ============================================================
// TRILHAS DE APRENDIZAGEM
// ============================================================

export * from "./trails/index.js";

// ============================================================
// OBJETOS DE CONHECIMENTO — TODAS AS ÁREAS
// ============================================================

export {
  knowledgeByArea,
  getKnowledgeCategories,
} from "./areas/index.js";

// ============================================================
// CONHECIMENTOS — LINGUAGENS
// ============================================================

export {
  knowledge as linguagensKnowledge,
  grammar as linguagensGrammar,
  getKnowledgeTopics as getLinguagensKnowledgeTopics,
  getKnowledgeTopicById as getLinguagensKnowledgeTopicById,
  getKnowledgeTopicsBySkill as getLinguagensKnowledgeTopicsBySkill,
  getDirectKnowledgeSkills as getLinguagensDirectKnowledgeSkills,
  getPedagogicalKnowledgeSkills as getLinguagensPedagogicalKnowledgeSkills,
  getKnowledgeSkills as getLinguagensKnowledgeSkills,
} from "./areas/lc/knowledge/index.js";

// ============================================================
// CONHECIMENTOS — CIÊNCIAS HUMANAS
// ============================================================

export {
  knowledge as humanasKnowledge,
  identities as humanasIdentities,
  geography as humanasGeography,
  institutions as humanasInstitutions,
  work as humanasWork,
  citizenship as humanasCitizenship,
  environment as humanasEnvironment,
  getKnowledgeTopics as getHumanasKnowledgeTopics,
  getKnowledgeTopicById as getHumanasKnowledgeTopicById,
  getKnowledgeTopicsBySkill as getHumanasKnowledgeTopicsBySkill,
  getDirectKnowledgeSkills as getHumanasDirectKnowledgeSkills,
  getPedagogicalKnowledgeSkills as getHumanasPedagogicalKnowledgeSkills,
  getKnowledgeSkills as getHumanasKnowledgeSkills,
} from "./areas/ch/knowledge/index.js";

// ============================================================
// TIPOS
// ============================================================

export type * from "./types/index.js";

// ============================================================
// VALIDAÇÃO — API PÚBLICA
// ============================================================

export {
  validateAllData,
  validateEnemMatrix,
  validateKnowledgeCategory,
  validateLearningTrail,
} from "./validation/index.js";
