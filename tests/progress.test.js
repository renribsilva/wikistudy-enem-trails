import { test } from "node:test";
import assert from "node:assert/strict";
import { getSkillCoverage, getCompetencyCoverage, lcTopics } from "../dist/index.js";
import {
  computeSkillCoverage,
  computeCompetencyCoverage,
} from "../dist/progress/coverage.js";

const topics = Object.values(lcTopics).flat();
const ids = topics.map((t) => t.id);
const make = (id, ...skills) => ({ id, title: id, keywords: [id], skills });

test("sem mapeamento completo há contagem, mas não porcentagem", () => {
  const h1 = getSkillCoverage("LC_H1", [ids[0], ids[0], "desconhecido"]);
  assert.equal(h1.done, 1);
  assert.equal(h1.total, topics.filter((t) => t.skills.includes("LC_H1")).length);
  assert.equal(h1.ratio, null);
});

test("habilidade completa tem porcentagem", () => {
  const sample = [make("a", "LC_H1"), make("b", "LC_H1")];
  const result = computeSkillCoverage(sample, ["LC_H1"], "LC_H1", ["a"]);
  assert.equal(result.ratio, 0.5);
});

test("competência é a média das habilidades", () => {
  const sample = [make("a", "LC_H1"), make("b", "LC_H1", "LC_H2"), make("c", "LC_H3"), make("d", "LC_H4")];
  const all = ["LC_H1", "LC_H2", "LC_H3", "LC_H4"];
  assert.equal(computeCompetencyCoverage(sample, all, "LC", 1, ["b"]).ratio, 0.375);
  assert.equal(computeCompetencyCoverage(sample, ["LC_H1"], "LC", 1, ["b"]).ratio, null);
});

test("códigos inexistentes retornam undefined", () => {
  assert.equal(getSkillCoverage("LC_H99", []), undefined);
  assert.equal(getCompetencyCoverage("LC", 99, []), undefined);
});
