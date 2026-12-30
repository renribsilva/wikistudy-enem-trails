import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import * as pkg from "../dist/index.js";

test("a versão dos metadados é a do package.json", () => {
  const { version } = JSON.parse(readFileSync(new URL("../package.json", import.meta.url)));
  assert.equal(pkg.getMetadata().version, version);
});

test("os totais dos metadados batem com o conteúdo", () => {
  const { counts, studyMinutes } = pkg.getMetadata();

  assert.deepEqual(counts, {
    modules: pkg.getModules().length,
    themes: pkg.getThemes().length,
    thematicUnits: pkg.getThematicUnits().length,
    topics: pkg.getThematicUnitTopics().length,
  });
  assert.equal(studyMinutes, pkg.getStudyTime());
  assert.equal(pkg.getMetadata("es").studyMinutes, pkg.getStudyTime({ language: "es" }));
});
