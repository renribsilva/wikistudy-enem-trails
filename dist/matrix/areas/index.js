import { enemMatrix } from "../data.js";
export function getAreas() {
    return Object.entries(enemMatrix.areas).map(([code, area]) => ({
        code: code,
        name: area.name,
    }));
}
export function getArea(code) {
    return enemMatrix.areas[code];
}
//# sourceMappingURL=index.js.map