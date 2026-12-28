import { lcConceptIds } from "../../ids/lc.js";
import { deepFreeze } from "../../utils/immutable.js";
import type { Topic } from "../../schemas/topics/index.js";
import { linguagensTopicList } from "./linguagens.js";
import { signosTopicList } from "./signos.js";

// Tópicos de Linguagens, agrupados pelo id do conceito.
export const lcTopics: Record<string, Topic[]> = {
  [lcConceptIds.linguagens]: linguagensTopicList,
  [lcConceptIds.signos]: signosTopicList,
};

deepFreeze(lcTopics);
