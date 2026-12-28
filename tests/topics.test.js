import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import {
  TopicSchema,
  lcTopics,
  linguagensConcepts,
} from "../dist/index.js";

const matrix = readFileSync(
  new URL("../src/matrix/data.json", import.meta.url),
  "utf8",
);
const topics = Object.values(lcTopics).flat();

test("tópicos são válidos e têm ids únicos", () => {
  for (const topic of topics) TopicSchema.parse(topic);
  const ids = [...linguagensConcepts, ...topics].map((item) => item.id);
  assert.equal(new Set(ids).size, ids.length);
});

test("tópicos apontam para conceitos e habilidades existentes", () => {
  const conceptIds = linguagensConcepts.map((c) => c.id);
  for (const id of Object.keys(lcTopics)) assert.ok(conceptIds.includes(id));
  for (const skill of topics.flatMap((t) => t.skills))
    assert.ok(matrix.includes(`"${skill}"`), skill);
});
