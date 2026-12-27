import type { KnowledgeCategory } from "../types/index.js";
/**
 * Valida estrutural e semanticamente uma categoria de conhecimento.
 *
 * Validação estrutural:
 * - Verifica campos obrigatórios;
 * - Verifica tipos de dados;
 * - Verifica a estrutura dos tópicos e subtópicos;
 * - Verifica o formato dos códigos das habilidades;
 * - Verifica a estrutura das relações diretas e pedagógicas.
 *
 * Validação semântica:
 * - Verifica se todas as habilidades diretamente associadas
 *   existem na matriz do ENEM;
 * - Verifica se todas as habilidades pedagogicamente associadas
 *   existem na matriz do ENEM.
 *
 * Lança um erro caso encontre inconsistências.
 */
export declare function validateKnowledgeCategory(category: KnowledgeCategory): void;
//# sourceMappingURL=knowledge.d.ts.map