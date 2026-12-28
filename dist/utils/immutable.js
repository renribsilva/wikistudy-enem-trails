/**
 * Congela recursivamente um objeto e todos os seus elementos.
 *
 * A proteção é aplicada em tempo de execução e também considera
 * referências circulares.
 */
export function deepFreeze(value, seen = new WeakSet()) {
    if (value === null || typeof value !== "object") {
        return value;
    }
    const object = value;
    if (seen.has(object)) {
        return value;
    }
    seen.add(object);
    for (const key of Reflect.ownKeys(object)) {
        deepFreeze(Reflect.get(object, key), seen);
    }
    Object.freeze(object);
    return value;
}
//# sourceMappingURL=immutable.js.map