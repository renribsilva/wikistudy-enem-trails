import { test } from "node:test";
import assert from "node:assert/strict";
import { getConceptsByCompetency, getSkillsByCompetence } from "../dist/index.js";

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
