import { deepFreeze } from "../../utils/immutable.js";
import { conceptOfLanguagesModule, linguaPortuguesaModule, linguaEstrangeiraModule, linguaEstrangeiraThemes, educacaoFisicaModule, educacaoFisicaThemes, praticasCorporaisThematicUnits, corpoSaudeThematicUnits, praticasDaCulturaCorporalThematicUnitTopics, atividadeFisicaESaudeThematicUnitTopics, corpoEMidiaThematicUnitTopics, linguagemCorporalEInclusaoThematicUnitTopics, leituraThematicUnits, repertorioThematicUnits, estruturaInglesThematicUnits, estruturaEspanholThematicUnits, verbosEspanholThematicUnitTopics, substantivosEDeterminantesEspanholThematicUnitTopics, pronomesEspanholThematicUnitTopics, modificadoresEPreposicoesEspanholThematicUnitTopics, oracoesEConexaoEspanholThematicUnitTopics, transformacoesEspanholThematicUnitTopics, formacaoDePalavrasEspanholThematicUnitTopics, leituraEmLinguaEstrangeiraThematicUnitTopics, vocabularioEmContextoThematicUnitTopics, verbosThematicUnitTopics, substantivosEDeterminantesThematicUnitTopics, pronomesThematicUnitTopics, modificadoresEPreposicoesThematicUnitTopics, oracoesEConexaoThematicUnitTopics, transformacoesThematicUnitTopics, formacaoDePalavrasThematicUnitTopics, conceptsOfLanguages, linguaPortuguesaThemes, usosDaLinguaThematicUnits, dialogoEntreTextosThematicUnits, ensinoDeGramaticaThematicUnits, textoImaginarioThematicUnits, clicheThematicUnitTopics, preconceitoEParodiaThematicUnitTopics, identidadeNacionalThematicUnitTopics, gramaticalidadeThematicUnitTopics, gramaticaEErroThematicUnitTopics, cienciaVersusAchismoThematicUnitTopics, funcaoIntertextualidadeThematicUnitTopics, protagonistaDoDiscursoThematicUnitTopics, linguaFaladaEscritaThematicUnitTopics, tipologiaTextualThematicUnitTopics, interlocucaoAdequacaoThematicUnitTopics, giriaContextoThematicUnitTopics, linguaContextoThematicUnitTopics, generosTextuaisThematicUnitTopics, funcoesDaLinguagemThematicUnitTopics, patrimonioLinguisticoThematicUnitTopics, efeitosDeSentidoThematicUnitTopics, representacaoComunicacaoThematicUnits, investigacaoCompreensaoThematicUnits, contextualizacaoSocioculturalThematicUnits, } from "./index.js";
// Ao criar um arquivo de conteúdo, registre-o aqui.
// As consultas, a cobertura e a validação leem estas listas.
export const lcModules = [
    conceptOfLanguagesModule,
    linguaPortuguesaModule,
    linguaEstrangeiraModule,
    educacaoFisicaModule,
];
export const lcThemes = [
    ...conceptsOfLanguages,
    ...linguaPortuguesaThemes,
    ...linguaEstrangeiraThemes,
    ...educacaoFisicaThemes,
];
export const lcThematicUnits = [
    ...representacaoComunicacaoThematicUnits,
    ...investigacaoCompreensaoThematicUnits,
    ...contextualizacaoSocioculturalThematicUnits,
    ...usosDaLinguaThematicUnits,
    ...dialogoEntreTextosThematicUnits,
    ...ensinoDeGramaticaThematicUnits,
    ...textoImaginarioThematicUnits,
    ...leituraThematicUnits,
    ...repertorioThematicUnits,
    ...estruturaInglesThematicUnits,
    ...estruturaEspanholThematicUnits,
    ...praticasCorporaisThematicUnits,
    ...corpoSaudeThematicUnits,
];
export const lcThematicUnitTopics = [
    ...linguaFaladaEscritaThematicUnitTopics,
    ...tipologiaTextualThematicUnitTopics,
    ...interlocucaoAdequacaoThematicUnitTopics,
    ...giriaContextoThematicUnitTopics,
    ...linguaContextoThematicUnitTopics,
    ...generosTextuaisThematicUnitTopics,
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
    ...leituraEmLinguaEstrangeiraThematicUnitTopics,
    ...vocabularioEmContextoThematicUnitTopics,
    ...verbosThematicUnitTopics,
    ...substantivosEDeterminantesThematicUnitTopics,
    ...pronomesThematicUnitTopics,
    ...modificadoresEPreposicoesThematicUnitTopics,
    ...oracoesEConexaoThematicUnitTopics,
    ...transformacoesThematicUnitTopics,
    ...formacaoDePalavrasThematicUnitTopics,
    ...verbosEspanholThematicUnitTopics,
    ...substantivosEDeterminantesEspanholThematicUnitTopics,
    ...pronomesEspanholThematicUnitTopics,
    ...modificadoresEPreposicoesEspanholThematicUnitTopics,
    ...oracoesEConexaoEspanholThematicUnitTopics,
    ...transformacoesEspanholThematicUnitTopics,
    ...formacaoDePalavrasEspanholThematicUnitTopics,
    ...praticasDaCulturaCorporalThematicUnitTopics,
    ...atividadeFisicaESaudeThematicUnitTopics,
    ...corpoEMidiaThematicUnitTopics,
    ...linguagemCorporalEInclusaoThematicUnitTopics,
];
deepFreeze(lcModules);
deepFreeze(lcThemes);
deepFreeze(lcThematicUnits);
deepFreeze(lcThematicUnitTopics);
//# sourceMappingURL=all.js.map