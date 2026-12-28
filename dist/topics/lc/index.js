import { lcConceptIds } from "../../ids/lc.js";
import { deepFreeze } from "../../utils/immutable.js";
import { linguagensTopicList } from "./linguagens.js";
import { signosTopicList } from "./signos.js";
// Tópicos de Linguagens, agrupados pelo id do conceito.
export const lcTopics = {
    [lcConceptIds.linguagens]: linguagensTopicList,
    [lcConceptIds.signos]: signosTopicList,
};
deepFreeze(lcTopics);
//# sourceMappingURL=index.js.map