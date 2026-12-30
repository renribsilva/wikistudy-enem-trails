import type {
  Module,
  Theme,
  ThematicUnit,
  ThematicUnitTopic,
} from "../../schemas/index.js";
import { deepFreeze } from "../../utils/immutable.js";
import {
  conceptOfLanguagesModule,
  linguaPortuguesaModule,
  linguaEstrangeiraModule,
  linguaEstrangeiraThemes,
  leituraThematicUnits,
  repertorioThematicUnits,
  estruturaInglesThematicUnits,
  estruturaEspanholThematicUnits,
  verbosEspanholThematicUnitTopics,
  substantivosEDeterminantesEspanholThematicUnitTopics,
  pronomesEspanholThematicUnitTopics,
  modificadoresEPreposicoesEspanholThematicUnitTopics,
  oracoesEConexaoEspanholThematicUnitTopics,
  transformacoesEspanholThematicUnitTopics,
  formacaoDePalavrasEspanholThematicUnitTopics,
  leituraEmLinguaEstrangeiraThematicUnitTopics,
  vocabularioEmContextoThematicUnitTopics,
  verbosThematicUnitTopics,
  substantivosEDeterminantesThematicUnitTopics,
  pronomesThematicUnitTopics,
  modificadoresEPreposicoesThematicUnitTopics,
  oracoesEConexaoThematicUnitTopics,
  transformacoesThematicUnitTopics,
  formacaoDePalavrasThematicUnitTopics,
  conceptsOfLanguages,
  linguaPortuguesaThemes,
  usosDaLinguaThematicUnits,
  dialogoEntreTextosThematicUnits,
  ensinoDeGramaticaThematicUnits,
  textoImaginarioThematicUnits,
  clicheThematicUnitTopics,
  preconceitoEParodiaThematicUnitTopics,
  identidadeNacionalThematicUnitTopics,
  gramaticalidadeThematicUnitTopics,
  gramaticaEErroThematicUnitTopics,
  cienciaVersusAchismoThematicUnitTopics,
  funcaoIntertextualidadeThematicUnitTopics,
  protagonistaDoDiscursoThematicUnitTopics,
  linguaFaladaEscritaThematicUnitTopics,
  tipologiaTextualThematicUnitTopics,
  interlocucaoAdequacaoThematicUnitTopics,
  giriaContextoThematicUnitTopics,
  linguaContextoThematicUnitTopics,
  generosTextuaisThematicUnitTopics,
  funcoesDaLinguagemThematicUnitTopics,
  patrimonioLinguisticoThematicUnitTopics,
  efeitosDeSentidoThematicUnitTopics,
  representacaoComunicacaoThematicUnits,
  investigacaoCompreensaoThematicUnits,
  contextualizacaoSocioculturalThematicUnits,
} from "./index.js";

// Ao criar um arquivo de conteúdo, registre-o aqui.
// As consultas, a cobertura e a validação leem estas listas.

export const lcModules: Module[] = [
  conceptOfLanguagesModule,
  linguaPortuguesaModule,
  linguaEstrangeiraModule,
];

export const lcThemes: Theme[] = [
  ...conceptsOfLanguages,
  ...linguaPortuguesaThemes,
  ...linguaEstrangeiraThemes,
];

export const lcThematicUnits: ThematicUnit[] = [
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
];

export const lcThematicUnitTopics: ThematicUnitTopic[] = [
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
];

deepFreeze(lcModules);
deepFreeze(lcThemes);
deepFreeze(lcThematicUnits);
deepFreeze(lcThematicUnitTopics);
