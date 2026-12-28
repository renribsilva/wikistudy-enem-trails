import { lcConceptIds } from "../../ids/lc.js";
import { deepFreeze } from "../../utils/immutable.js";
import { linguagensTopicList } from "./linguagens.js";
import { signosTopicList } from "./signos.js";
// Tópicos de conceitos, agrupados pelo id do conceito.
export const lcConceptTopics = {
    [lcConceptIds.linguagens]: linguagensTopicList,
    [lcConceptIds.signos]: signosTopicList,
};
deepFreeze(lcConceptTopics);
//# sourceMappingURL=index.js.map