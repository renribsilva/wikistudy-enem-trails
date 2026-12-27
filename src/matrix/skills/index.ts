import { enemMatrix } from "../data.js";

import type { EnemAreaCode } from "../../types/index.js";

export function getSkills(areaCode: EnemAreaCode) {
  return enemMatrix.areas[areaCode].skills;
}

export function getSkillsByCompetence(
  areaCode: EnemAreaCode,
  competence: number
) {
  return enemMatrix.areas[areaCode].skills.filter(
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
