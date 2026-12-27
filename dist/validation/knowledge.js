import { KnowledgeCategorySchema } from "../schemas/index.js";
import { getSkillByCode } from "../matrix/index.js";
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
export function validateKnowledgeCategory(category) {
    // ==========================================================
    // VALIDAÇÃO ESTRUTURAL
    // ==========================================================
    const validatedCategory = KnowledgeCategorySchema.parse(category);
    const invalidReferences = [];
    // ==========================================================
    // HABILIDADES
    // ==========================================================
    for (const topic of validatedCategory.topics) {
        const relations = [
            {
                type: "direta",
                skills: topic.skills.direct,
            },
            {
                type: "pedagógica",
                skills: topic.skills.pedagogical,
            },
        ];
        for (const relation of relations) {
            for (const skillCode of relation.skills) {
                if (!getSkillByCode(skillCode)) {
                    invalidReferences.push(`Categoria "${validatedCategory.id}", tópico "${topic.id}": habilidade "${skillCode}" (${relation.type}) não encontrada na matriz.`);
                }
            }
        }
    }
    // ==========================================================
    // RESULTADO
    // ==========================================================
    if (invalidReferences.length > 0) {
        throw new Error([
            "Foram encontradas referências inválidas às habilidades da matriz:",
            ...invalidReferences.map((reference) => `- ${reference}`),
        ].join("\n"));
    }
}
//# sourceMappingURL=knowledge.js.map