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
  conceptsOfLanguages,
  linguaPortuguesaThemes,
  usosDaLinguaThematicUnits,
  linguaPortuguesaThematicUnitTopics,
  linguagensThematicUnits,
  signosThematicUnits,
  analiseESinteseThematicUnits,
  arbitrariedadeMotivacaoSignoThematicUnits,
  classificacaoThematicUnits,
  correlacaoIdentidadeIntegracaoThematicUnits,
  culturaThematicUnits,
  denotacaoEConotacaoThematicUnits,
  globalizacaoLocalizacaoThematicUnits,
  gramaticaThematicUnits,
  hipertextoThematicUnits,
  informacaoERedundanciaThematicUnits,
  interlocucaoSignificacaoDialogismoThematicUnits,
  metalinguagemThematicUnits,
  outrosConceitosThematicUnits,
  textoThematicUnits,
} from "./index.js";

// Ao criar um arquivo de conteúdo, registre-o aqui.
// As consultas, a cobertura e a validação leem estas listas.

export const lcModules: Module[] = [
  conceptOfLanguagesModule,
  linguaPortuguesaModule,
];

export const lcThemes: Theme[] = [
  ...conceptsOfLanguages,
  ...linguaPortuguesaThemes,
];

export const lcThematicUnits: ThematicUnit[] = [
  ...linguagensThematicUnits,
  ...signosThematicUnits,
  ...analiseESinteseThematicUnits,
  ...arbitrariedadeMotivacaoSignoThematicUnits,
  ...classificacaoThematicUnits,
  ...correlacaoIdentidadeIntegracaoThematicUnits,
  ...culturaThematicUnits,
  ...denotacaoEConotacaoThematicUnits,
  ...globalizacaoLocalizacaoThematicUnits,
  ...gramaticaThematicUnits,
  ...hipertextoThematicUnits,
  ...informacaoERedundanciaThematicUnits,
  ...interlocucaoSignificacaoDialogismoThematicUnits,
  ...metalinguagemThematicUnits,
  ...outrosConceitosThematicUnits,
  ...textoThematicUnits,
  ...usosDaLinguaThematicUnits,
];

export const lcThematicUnitTopics: ThematicUnitTopic[] = [
  ...linguaPortuguesaThematicUnitTopics,
];

deepFreeze(lcModules);
deepFreeze(lcThemes);
deepFreeze(lcThematicUnits);
deepFreeze(lcThematicUnitTopics);
