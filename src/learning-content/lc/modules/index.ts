import { lcModuleIds } from "../../../ids/lc/modules-ids/modules-ids.js";
import type { Module } from "../../../schemas/index.js";

export const conceptOfLanguagesModule: Module = {
  id: lcModuleIds.conceptsOfLanguages,
  title: "Conceitos estruturantes de Linguagens",
  order: 1,
};

export const linguaPortuguesaModule: Module = {
  id: lcModuleIds.linguaPortuguesa,
  title: "Língua Portuguesa",
  order: 2,
};

export const linguaEstrangeiraModule: Module = {
  id: lcModuleIds.linguaEstrangeira,
  title: "Língua Estrangeira Moderna",
  order: 3,
};

export const educacaoFisicaModule: Module = {
  id: lcModuleIds.educacaoFisica,
  title: "Educação Física",
  order: 4,
};

export const arteModule: Module = {
  id: lcModuleIds.arte,
  title: "Arte",
  order: 5,
};

export const informaticaModule: Module = {
  id: lcModuleIds.informatica,
  title: "Informática",
  order: 6,
};
