import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { informaticaThemeIds } from "../../../ids/lc/themes-ids/informatica-ids.js";
import type { Theme } from "../../../schemas/index.js";

export const informaticaThemes: Theme[] = [
  {
    id: informaticaThemeIds.ferramentaDoCotidiano,
    moduleId: lcModuleIds.informatica,
    title: "Ferramenta do cotidiano",
    order: 1,
  },
  {
    id: informaticaThemeIds.mediadorDaComunicacao,
    moduleId: lcModuleIds.informatica,
    title: "Mediador da comunicação",
    order: 2,
  },
  {
    id: informaticaThemeIds.armazenagemEBusca,
    moduleId: lcModuleIds.informatica,
    title: "Armazenagem e busca de informações",
    order: 3,
  },
  {
    id: informaticaThemeIds.disseminacao,
    moduleId: lcModuleIds.informatica,
    title: "Disseminação de informações",
    order: 4,
  },
];
