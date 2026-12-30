import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import { arteThemeIds } from "../../../ids/lc/themes-ids/arte-ids.js";
import type { Theme } from "../../../schemas/index.js";

export const arteThemes: Theme[] = [
  {
    id: arteThemeIds.fazerArtistico,
    moduleId: lcModuleIds.arte,
    title: "O fazer artístico",
    order: 1,
  },
  {
    id: arteThemeIds.apreciacaoDaArte,
    moduleId: lcModuleIds.arte,
    title: "A apreciação da arte",
    order: 2,
  },
  {
    id: arteThemeIds.arteNaSociedade,
    moduleId: lcModuleIds.arte,
    title: "A arte na sociedade",
    order: 3,
  },
];
