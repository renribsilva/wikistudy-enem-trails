import { enemMatrix } from "../data.js";

import type { EnemAreaCode } from "../../types/index.js";

export function getAreas() {
  return Object.entries(enemMatrix.areas).map(([code, area]) => ({
    code: code as EnemAreaCode,
    name: area.name,
  }));
}

/** Retorna `undefined` quando o código não é de uma área. */
export function getArea(code: EnemAreaCode) {
  return Object.hasOwn(enemMatrix.areas, code)
    ? enemMatrix.areas[code]
    : undefined;
}
