import { test } from "node:test";
import assert from "node:assert/strict";
import { ConceptSchema, linguagensConcepts } from "../dist/index.js";

test("conceitos são válidos e têm ids únicos", () => {
  for (const concept of linguagensConcepts) ConceptSchema.parse(concept);
  const ids = linguagensConcepts.map((c) => c.id);
  assert.equal(new Set(ids).size, ids.length);
});
