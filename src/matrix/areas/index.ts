import { enemMatrix } from "../data.js";

import type { EnemAreaCode } from "../../types/index.js";

export function getAreas() {
  return Object.entries(enemMatrix.areas).map(([code, area]) => ({
    code: code as EnemAreaCode,
    name: area.name,
  }));
}

export function getArea(code: EnemAreaCode) {
  return enemMatrix.areas[code];
}
