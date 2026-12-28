import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as pkg from "../dist/index.js";

const { getConceptsByCompetency, getSkillsByCompetence } = pkg;

test("traz só os tópicos da competência pedida", () => {
  const skills = getSkillsByCompetence("LC", 5).map((s) => s.code);
  const result = getConceptsByCompetency("LC", 5);

  assert.deepEqual(result.map((r) => r.concept.title), ["Signo e símbolo"]);
  assert.equal(result[0].topics.length, 2);
  for (const topic of result[0].topics)
    assert.ok(topic.skills.some((s) => skills.includes(s)));
});

test("competência sem conteúdo ou inexistente retorna lista vazia", () => {
  assert.deepEqual(getConceptsByCompetency("LC", 2), []);
  assert.deepEqual(getConceptsByCompetency("LC", 99), []);
  assert.deepEqual(getConceptsByCompetency("MT", 1), []);
});

test("consultas por conceito, tópico e habilidade", () => {
  const [concept] = pkg.getConcepts("LC");
  const [topic] = pkg.getTopicsByConcept(concept.id);

  assert.equal(pkg.getConceptById(concept.id), concept);
  assert.equal(pkg.getTopicById(topic.id), topic);
  assert.equal(pkg.getConceptByTopic(topic.id), concept);
  assert.equal(pkg.getConceptsBySkill("LC_H16").length, 1);
  assert.deepEqual(
    pkg.getSkillsByConcept(concept.id).map((s) => s.code),
    ["LC_H1", "LC_H11", "LC_H21", "LC_H22", "LC_H29"],
  );
  assert.deepEqual(pkg.getConceptCoverage(concept.id, [topic.id]), {
    conceptId: concept.id,
    done: 1,
    total: 8,
    ratio: 0.125,
  });
});

test("ids desconhecidos não quebram", () => {
  for (const id of ["x", "toString", "__proto__"]) {
    assert.equal(pkg.getConceptById(id), undefined);
    assert.equal(pkg.getTopicById(id), undefined);
    assert.equal(pkg.getConceptByTopic(id), undefined);
    assert.equal(pkg.getConceptCoverage(id, []), undefined);
    assert.deepEqual(pkg.getTopicsByConcept(id), []);
    assert.deepEqual(pkg.getSkillsByConcept(id), []);
    assert.deepEqual(pkg.getConceptsBySkill(id), []);
  }
  assert.deepEqual(pkg.getConcepts("MT"), []);
});

test("conceitos e tópicos não podem ser alterados", () => {
  const [concept] = pkg.getConcepts("LC");
  assert.throws(() => { concept.title = "x"; }, TypeError);
  assert.throws(() => { pkg.getTopicsByConcept(concept.id)[0].skills.push("x"); }, TypeError);
});

test("o README documenta todas as funções exportadas", () => {
  const readme = readFileSync(new URL("../README.md", import.meta.url), "utf8");
  for (const [name, value] of Object.entries(pkg)) {
    if (typeof value === "function") assert.ok(readme.includes(`${name}(`), name);
  }
});

test("sem área, traz tudo", () => {
  const all = pkg.getTopics();

  assert.equal(pkg.getConcepts().length, 2);
  assert.equal(all.length, 14);
  assert.deepEqual(all, pkg.getTopics("LC"));
  assert.deepEqual(pkg.getTopics("MT"), []);
  assert.deepEqual(pkg.getConcepts("toString"), []);
});
