import { test } from "node:test";
import assert from "node:assert/strict";
import * as pkg from "../dist/index.js";

test("cada unidade programável aparece uma vez e depende só do que está na lista", () => {
  const units = pkg.getSchedulableUnits({ language: "en" });
  const ids = new Set(units.map((u) => u.id));

  assert.equal(ids.size, units.length);

  for (const unit of units) {
    assert.equal(unit.durationInMinutes % 15, 0, unit.id);
    for (const id of unit.prerequisiteIds) assert.ok(ids.has(id), id);
  }
});

test("o concluído e o outro idioma ficam fora", () => {
  const all = pkg.getSchedulableUnits({ language: "en" });
  const prerequisite = all.find((u) => u.type === "prerequisite");
  const topic = all.find((u) => u.type === "topic");
  const rest = pkg.getSchedulableUnits({ language: "en", doneIds: [prerequisite.id, topic.id] });

  for (const unit of rest) {
    assert.ok(unit.id !== prerequisite.id && unit.id !== topic.id);
    assert.ok(!unit.prerequisiteIds.includes(prerequisite.id));
    assert.notEqual(pkg.getThematicUnitById(unit.thematicUnitId).language, "es");
  }
});
