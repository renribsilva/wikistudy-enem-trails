import { lcModuleIds } from "../../../ids/lc/modules-ids.js";
import { conceptOfLanguagesThemesIds } from "../../../ids/lc/themes-ids/concepts-of-languages-ids.js";
import { deepFreeze } from "../../../utils/immutable.js";
export const conceptsOfLanguages = [
    // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 39
    {
        id: conceptOfLanguagesThemesIds.linguagens,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Linguagens: verbal, não-verbal, digital",
        order: 1,
    },
    // Fonte: PCN+ Ensino Médio, Linguagens (2002), p. 40-41
    {
        id: conceptOfLanguagesThemesIds.signosESimbolos,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Signo e símbolo",
        order: 2,
    },
    {
        id: conceptOfLanguagesThemesIds.denotacaoEConotacao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Denotação e conotação",
        order: 3,
    },
    {
        id: conceptOfLanguagesThemesIds.gramatica,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Gramática",
        order: 4,
    },
    {
        id: conceptOfLanguagesThemesIds.texto,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Texto",
        order: 5,
    },
    {
        id: conceptOfLanguagesThemesIds.interlocucaoSignificacaoDialogismo,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Interlocução, significação e dialogismo",
        order: 6,
    },
    {
        id: conceptOfLanguagesThemesIds.analiseESintese,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Análise e síntese",
        order: 7,
    },
    {
        id: conceptOfLanguagesThemesIds.correlacaoIdentidadeIntegracao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Correlação, identidade e integração",
        order: 8,
    },
    {
        id: conceptOfLanguagesThemesIds.classificacao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Classificação",
        order: 9,
    },
    {
        id: conceptOfLanguagesThemesIds.informacaoERedundancia,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Informação versus redundância",
        order: 10,
    },
    {
        id: conceptOfLanguagesThemesIds.hipertexto,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Hipertexto",
        order: 11,
    },
    {
        id: conceptOfLanguagesThemesIds.metalinguagem,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Metalinguagem",
        order: 12,
    },
    {
        id: conceptOfLanguagesThemesIds.cultura,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Cultura",
        order: 13,
    },
    {
        id: conceptOfLanguagesThemesIds.globalizacaoLocalizacao,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Globalização versus localização",
        order: 14,
    },
    {
        id: conceptOfLanguagesThemesIds.arbitrariedadeMotivacaoSigno,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Arbitrariedade versus motivação dos signos e símbolos",
        order: 15,
    },
    {
        id: conceptOfLanguagesThemesIds.outrosConceitos,
        moduleId: lcModuleIds.conceptsOfLanguages,
        title: "Outros conceitos",
        order: 16,
    },
];
deepFreeze(conceptsOfLanguages);
//# sourceMappingURL=concepts-of-languages.js.map