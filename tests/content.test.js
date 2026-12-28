import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import * as pkg from "../dist/index.js";

test("os dados passam na validação", () => {
  pkg.validateAllData();
});

test("todo tema de conceito tem unidades temáticas", () => {
  const [concepts] = pkg.getModules();
  for (const theme of pkg.getThemesByModule(concepts.id)) {
    assert.ok(pkg.getThematicUnitsByTheme(theme.id).length > 0, theme.title);
  }
});

test("nenhum arquivo de unidades fica fora das consultas", async () => {
  const root = new URL("../dist/learning-content/lc/thematic-units/", import.meta.url);
  const ids = new Set(pkg.getThematicUnits().map((u) => u.id));

  for (const file of readdirSync(root, { recursive: true })) {
    if (!file.endsWith(".js") || file.endsWith("index.js")) continue;
    for (const units of Object.values(await import(new URL(file, root)))) {
      for (const unit of units) assert.ok(ids.has(unit.id), `${file}: ${unit.title}`);
    }
  }
});

test("navegação de módulo até tópico", () => {
  const [topic] = pkg.getThematicUnitTopics();
  const theme = pkg.getThemeByThematicUnitTopic(topic.id);
  const module = pkg.getModuleById(theme.moduleId);

  assert.ok(pkg.getThemesByModule(module.id).includes(theme));
  assert.equal(pkg.getThematicUnitTopicById(topic.id), topic);
  assert.ok(pkg.getThematicUnitTopicsByTheme(theme.id).includes(topic));
});

test("ids desconhecidos não quebram", () => {
  for (const id of ["x", "toString", "__proto__"]) {
    assert.equal(pkg.getModuleById(id), undefined);
    assert.equal(pkg.getThemeById(id), undefined);
    assert.equal(pkg.getThematicUnitById(id), undefined);
    assert.equal(pkg.getThematicUnitTopicById(id), undefined);
    assert.equal(pkg.getThemeByThematicUnitTopic(id), undefined);
    assert.equal(pkg.getThemeCoverage(id, []), undefined);
    assert.deepEqual(pkg.getThemesByModule(id), []);
    assert.deepEqual(pkg.getThematicUnitsByTheme(id), []);
    assert.deepEqual(pkg.getThematicUnitTopicsByUnit(id), []);
    assert.deepEqual(pkg.getThematicUnitTopicsByTheme(id), []);
  }
});

test("os dados não podem ser alterados", () => {
  for (const list of [pkg.getModules(), pkg.getThemes(), pkg.getThematicUnits(), pkg.getThematicUnitTopics()]) {
    assert.throws(() => { list[0].title = "x"; }, TypeError);
    assert.throws(() => { list.push({}); }, TypeError);
  }
});

test("o README documenta todas as funções exportadas", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  for (const [name, value] of Object.entries(pkg)) {
    if (typeof value === "function") assert.ok(readme.includes(`${name}(`), name);
  }
});

test("pré-requisitos são unidades de conceitos", () => {
  const [concepts] = pkg.getModules();
  for (const unit of pkg.getThematicUnits()) {
    for (const required of pkg.getPrerequisiteUnits(unit.id)) {
      assert.equal(pkg.getThemeById(required.themeId).moduleId, concepts.id);
    }
  }
  assert.deepEqual(pkg.getPrerequisiteUnits("x"), []);
});
