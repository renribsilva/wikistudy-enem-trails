/** Versão somente leitura de um tipo, em todos os níveis. */
export type DeepReadonly<T> =
  T extends (...args: never[]) => unknown
  ? T
  : T extends readonly (infer U)[]
  ? readonly DeepReadonly<U>[]
  : T extends object
  ? {
    readonly [K in keyof T]: DeepReadonly<T[K]>;
  }
  : T;

/**
 * Congela recursivamente um objeto e todos os seus elementos.
 *
 * A proteção é aplicada em tempo de execução e também considera
 * referências circulares.
 */
export function deepFreeze<T>(
  value: T,
  seen = new WeakSet<object>()
): DeepReadonly<T> {
  if (value === null || typeof value !== "object") {
    return value as DeepReadonly<T>;
  }

  const object = value as object;

  if (seen.has(object)) {
    return value as DeepReadonly<T>;
  }

  seen.add(object);

  for (const key of Reflect.ownKeys(object)) {
    deepFreeze(Reflect.get(object, key), seen);
  }

  Object.freeze(object);

  return value as DeepReadonly<T>;
}
