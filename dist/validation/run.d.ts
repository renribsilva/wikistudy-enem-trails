/**
 * Valida a matriz do ENEM, os conceitos, os tópicos de conceitos
 * e toda a estrutura de learning content.
 *
 * Reprova erros estruturais e referências inexistentes.
 * Conteúdo ainda não escrito não é erro.
 */
export declare function validateAllData(): void;
/** Lista o que ainda falta escrever. Não são erros. */
export declare function getGaps(): {
    conceptsWithoutTopics: string[];
    skillsWithoutTopics: string[];
    incompleteSkills: string[];
};
//# sourceMappingURL=run.d.ts.map