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
  linguaFaladaEscritaThematicUnitTopics,
  tipologiaTextualThematicUnitTopics,
  interlocucaoAdequacaoThematicUnitTopics,
  giriaContextoThematicUnitTopics,
  linguaContextoThematicUnitTopics,
  representacaoComunicacaoThematicUnits,
  investigacaoCompreensaoThematicUnits,
  contextualizacaoSocioculturalThematicUnits,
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
  ...representacaoComunicacaoThematicUnits,
  ...investigacaoCompreensaoThematicUnits,
  ...contextualizacaoSocioculturalThematicUnits,
  ...usosDaLinguaThematicUnits,
];

export const lcThematicUnitTopics: ThematicUnitTopic[] = [
  ...linguaFaladaEscritaThematicUnitTopics,
  ...tipologiaTextualThematicUnitTopics,
  ...interlocucaoAdequacaoThematicUnitTopics,
  ...giriaContextoThematicUnitTopics,
  ...linguaContextoThematicUnitTopics,
];

deepFreeze(lcModules);
deepFreeze(lcThemes);
deepFreeze(lcThematicUnits);
deepFreeze(lcThematicUnitTopics);
