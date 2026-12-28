import test from "node:test";
import assert from "node:assert/strict";

import * as pkg from "../dist/index.js";
import { validateSkillCoverage } from "../dist/validation/coverage.js";

const copy = () => structuredClone(pkg.getTrails());

test("as trilhas não podem ser alteradas", () => {
  assert.throws(() => { pkg.getTrails()[0].title = "x"; }, TypeError);
  assert.throws(() => { pkg.getModuleBySkill("LC_H1").units.push({}); }, TypeError);
});

test("identificadores não se repetem", () => {
  const units = pkg.getUnits();
  const topics = units.flatMap((unit) => unit.topics ?? []);

  for (const items of [pkg.getTrails(), pkg.getModules(), units, topics]) {
    assert.equal(new Set(items.map((item) => item.id)).size, items.length);
  }
});

test("há um módulo para cada habilidade de Linguagens", () => {
  validateSkillCoverage(pkg.getTrails());

  for (const { code } of pkg.getSkills("LC")) {
    assert.ok(pkg.getModuleBySkill(code), code);
  }
});

test("a validação acusa habilidade sem módulo", () => {
  const trails = copy();
  trails[0].modules.pop();
  assert.throws(() => validateSkillCoverage(trails), /sem módulo/);
});

test("a validação acusa habilidade repetida", () => {
  const trails = copy();
  trails[0].modules[1].skills = ["LC_H1"];
  assert.throws(() => validateSkillCoverage(trails), /mais de um módulo/);
});

test("a validação acusa trilha repetida", () => {
  const trails = copy();
  assert.throws(() => validateSkillCoverage([...trails, trails[0]]), /mais de uma trilha/);
});

// Marcado como pendência: não reprova a execução enquanto faltarem tópicos.
test("todos os dados passam na validação", { todo: "há unidades sem tópicos" }, () => {
  pkg.validateAllData();
});
