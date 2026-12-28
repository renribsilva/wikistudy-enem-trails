import { getArea } from "../areas/index.js";

import type {
  EnemAreaCode,
  EnemCompetency,
} from "../../types/index.js";

/** Retorna uma lista vazia quando o código não é de uma área. */
export function getCompetencies(
  areaCode: EnemAreaCode
): readonly Readonly<EnemCompetency>[] {
  return getArea(areaCode)?.competencies ?? [];
}

export function getCompetency(
  areaCode: EnemAreaCode,
  competencyCode: string
): Readonly<EnemCompetency> | undefined {
  return getCompetencies(areaCode).find(
    (competency) => competency.code === competencyCode
  );
}
