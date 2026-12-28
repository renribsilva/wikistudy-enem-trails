import test from "node:test";
import assert from "node:assert/strict";

import * as pkg from "../dist/index.js";

test("cada área tem 30 habilidades", () => {
  for (const { code } of pkg.getAreas()) {
    assert.equal(pkg.getSkills(code).length, 30);
  }
});

test("código inválido não quebra", () => {
  for (const code of ["XX", "", "toString", undefined]) {
    assert.deepEqual(pkg.getSkills(code), []);
    assert.deepEqual(pkg.getSkillsByCompetence(code, 1), []);
    assert.deepEqual(pkg.getCompetencies(code), []);
    assert.equal(pkg.getCompetency(code, "LC_C1"), undefined);
    assert.equal(pkg.getArea(code), undefined);
  }
});

test("a matriz não pode ser alterada", () => {
  assert.throws(() => { pkg.enemMatrix.id = "x"; }, TypeError);
  assert.throws(() => { pkg.getSkills("LC")[0].description = "x"; }, TypeError);
  assert.throws(() => { pkg.getCompetencies("LC").push({}); }, TypeError);
});
