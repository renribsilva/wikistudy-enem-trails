import { enemMatrix } from "../data.js";

import type {
  EnemAreaCode,
  EnemCompetency,
} from "../../types/index.js";

export function getCompetencies(
  areaCode: EnemAreaCode
): EnemCompetency[] {
  return enemMatrix.areas[areaCode].competencies;
}

export function getCompetency(
  areaCode: EnemAreaCode,
  competencyCode: string
): EnemCompetency | undefined {
  return enemMatrix.areas[areaCode].competencies.find(
    (competency) => competency.code === competencyCode
  );
}
