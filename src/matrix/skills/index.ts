import { enemMatrix } from "../data.js";
import { getArea } from "../areas/index.js";

import type { EnemAreaCode } from "../../types/index.js";

/** Retorna uma lista vazia quando o código não é de uma área. */
export function getSkills(areaCode: EnemAreaCode) {
  return getArea(areaCode)?.skills ?? [];
}

export function getSkillsByCompetence(
  areaCode: EnemAreaCode,
  competence: number
) {
  return getSkills(areaCode).filter(
    (skill) => skill.competence === competence
  );
}

export function getSkillByCode(code: string) {
  for (const area of Object.values(enemMatrix.areas)) {
    const skill = area.skills.find((item) => item.code === code);

    if (skill) return skill;
  }

  return undefined;
}
