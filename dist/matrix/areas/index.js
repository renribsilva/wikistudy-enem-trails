import { enemMatrix } from "../data.js";
export function getAreas() {
    return Object.entries(enemMatrix.areas).map(([code, area]) => ({
        code: code,
        name: area.name,
    }));
}
/** Retorna `undefined` quando o código não é de uma área. */
export function getArea(code) {
    return Object.hasOwn(enemMatrix.areas, code)
        ? enemMatrix.areas[code]
        : undefined;
}
//# sourceMappingURL=index.js.map