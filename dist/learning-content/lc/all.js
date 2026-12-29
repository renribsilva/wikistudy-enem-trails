import { deepFreeze } from "../../utils/immutable.js";
import { conceptOfLanguagesModule, linguaPortuguesaModule, conceptsOfLanguages, linguaPortuguesaThemes, usosDaLinguaThematicUnits, dialogoEntreTextosThematicUnits, ensinoDeGramaticaThematicUnits, textoImaginarioThematicUnits, clicheThematicUnitTopics, preconceitoEParodiaThematicUnitTopics, identidadeNacionalThematicUnitTopics, gramaticalidadeThematicUnitTopics, gramaticaEErroThematicUnitTopics, cienciaVersusAchismoThematicUnitTopics, funcaoIntertextualidadeThematicUnitTopics, protagonistaDoDiscursoThematicUnitTopics, linguaFaladaEscritaThematicUnitTopics, tipologiaTextualThematicUnitTopics, interlocucaoAdequacaoThematicUnitTopics, giriaContextoThematicUnitTopics, linguaContextoThematicUnitTopics, generosTextuaisThematicUnitTopics, coesaoCoerenciaThematicUnitTopics, funcoesDaLinguagemThematicUnitTopics, patrimonioLinguisticoThematicUnitTopics, efeitosDeSentidoThematicUnitTopics, representacaoComunicacaoThematicUnits, investigacaoCompreensaoThematicUnits, contextualizacaoSocioculturalThematicUnits, } from "./index.js";
// Ao criar um arquivo de conteúdo, registre-o aqui.
// As consultas, a cobertura e a validação leem estas listas.
export const lcModules = [
    conceptOfLanguagesModule,
    linguaPortuguesaModule,
];
export const lcThemes = [
    ...conceptsOfLanguages,
    ...linguaPortuguesaThemes,
];
export const lcThematicUnits = [
    ...representacaoComunicacaoThematicUnits,
    ...investigacaoCompreensaoThematicUnits,
    ...contextualizacaoSocioculturalThematicUnits,
    ...usosDaLinguaThematicUnits,
    ...dialogoEntreTextosThematicUnits,
    ...ensinoDeGramaticaThematicUnits,
    ...textoImaginarioThematicUnits,
];
export const lcThematicUnitTopics = [
    ...linguaFaladaEscritaThematicUnitTopics,
    ...tipologiaTextualThematicUnitTopics,
    ...interlocucaoAdequacaoThematicUnitTopics,
    ...giriaContextoThematicUnitTopics,
    ...linguaContextoThematicUnitTopics,
    ...generosTextuaisThematicUnitTopics,
    ...coesaoCoerenciaThematicUnitTopics,
    ...funcoesDaLinguagemThematicUnitTopics,
    ...patrimonioLinguisticoThematicUnitTopics,
    ...efeitosDeSentidoThematicUnitTopics,
    ...funcaoIntertextualidadeThematicUnitTopics,
    ...protagonistaDoDiscursoThematicUnitTopics,
    ...gramaticalidadeThematicUnitTopics,
    ...gramaticaEErroThematicUnitTopics,
    ...cienciaVersusAchismoThematicUnitTopics,
    ...clicheThematicUnitTopics,
    ...preconceitoEParodiaThematicUnitTopics,
    ...identidadeNacionalThematicUnitTopics,
];
deepFreeze(lcModules);
deepFreeze(lcThemes);
deepFreeze(lcThematicUnits);
deepFreeze(lcThematicUnitTopics);
//# sourceMappingURL=all.js.map