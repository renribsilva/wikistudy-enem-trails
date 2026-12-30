import { test } from "node:test";
import assert from "node:assert/strict";
import * as pkg from "../dist/index.js";
import {
  computeSkillCoverage,
  computeCompetencyCoverage,
} from "../dist/progress/coverage.js";

const make = (id, ...skills) => ({ id, skills });

test("sem mapeamento completo há contagem, mas não porcentagem", () => {
  const [topic] = pkg.getThematicUnitTopics();
  const result = pkg.getSkillCoverage(topic.skills[0], [topic.id, topic.id, "x"]);

  assert.equal(result.done, 1);
  assert.equal(result.ratio, null);
});

test("habilidade completa tem porcentagem", () => {
  const sample = [make("a", "LC_H1"), make("b", "LC_H1")];
  assert.equal(computeSkillCoverage(sample, ["LC_H1"], "LC_H1", ["a"]).ratio, 0.5);
});

test("competência é a média das habilidades", () => {
  const sample = [make("a", "LC_H1"), make("b", "LC_H1", "LC_H2"), make("c", "LC_H3"), make("d", "LC_H4")];
  const all = ["LC_H1", "LC_H2", "LC_H3", "LC_H4"];

  assert.equal(computeCompetencyCoverage(sample, all, "LC", 1, ["b"]).ratio, 0.375);
  assert.equal(computeCompetencyCoverage(sample, ["LC_H1"], "LC", 1, ["b"]).ratio, null);
});

test("cobertura de tema", () => {
  const [topic] = pkg.getThematicUnitTopics();
  const theme = pkg.getThemeByThematicUnitTopic(topic.id);
  const total = pkg.getThematicUnitTopicsByTheme(theme.id).length;

  assert.equal(pkg.getThemeCoverage(theme.id, [topic.id]).ratio, 1 / total);
});

test("códigos inexistentes retornam undefined", () => {
  assert.equal(pkg.getSkillCoverage("LC_H99", []), undefined);
  assert.equal(pkg.getCompetencyCoverage("LC", 99, []), undefined);
});

test("tema de conceitos conta unidades concluídas", () => {
  const [concepts] = pkg.getModules();
  const [theme] = pkg.getThemesByModule(concepts.id);
  const units = pkg.getThematicUnitsByTheme(theme.id);

  assert.deepEqual(pkg.getThemeCoverage(theme.id, [units[0].id]), {
    themeId: theme.id,
    done: 1,
    total: units.length,
    ratio: 1 / units.length,
  });
});

test("cobertura considera o idioma escolhido", () => {
  const unit = pkg.getThematicUnits().find((u) => u.language === "en");
  const [topic] = pkg.getThematicUnitTopicsByUnit(unit.id);
  const { themeId } = unit;

  assert.equal(pkg.getThemeCoverage(themeId, [topic.id], "en").done, 1);
  assert.equal(pkg.getThemeCoverage(themeId, [topic.id], "es").done, 0);

  const all = pkg.getThematicUnitTopicsByTheme(themeId).length;
  const en = pkg.getThemeCoverage(themeId, [], "en").total;
  const es = pkg.getThemeCoverage(themeId, [], "es").total;
  assert.equal(en + es, all);
});

test("tempo de estudo soma cada tópico uma vez", () => {
  const sum = (list) => list.reduce((s, t) => s + t.minStudyMinutes, 0);
  const [topic] = pkg.getThematicUnitTopics();
  const { thematicUnitId } = topic;
  const units = pkg.getThematicUnits();

  assert.equal(pkg.getStudyTime(), sum(pkg.getThematicUnitTopics()));
  assert.equal(pkg.getStudyTime({ thematicUnitId }), sum(pkg.getThematicUnitTopicsByUnit(thematicUnitId)));
  assert.equal(pkg.getStudyTime({ moduleId: "x" }), 0);

  const es = new Set(units.filter((u) => u.language === "es").map((u) => u.id));
  const spanish = pkg.getThematicUnitTopics().filter((t) => es.has(t.thematicUnitId));
  assert.equal(pkg.getStudyTime({ language: "en" }), pkg.getStudyTime() - sum(spanish));
});
