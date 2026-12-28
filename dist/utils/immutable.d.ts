/** Versão somente leitura de um tipo, em todos os níveis. */
export type DeepReadonly<T> = T extends (...args: never[]) => unknown ? T : T extends readonly (infer U)[] ? readonly DeepReadonly<U>[] : T extends object ? {
    readonly [K in keyof T]: DeepReadonly<T[K]>;
} : T;
/**
 * Congela recursivamente um objeto e todos os seus elementos.
 *
 * A proteção é aplicada em tempo de execução e também considera
 * referências circulares.
 */
export declare function deepFreeze<T>(value: T, seen?: WeakSet<object>): DeepReadonly<T>;
//# sourceMappingURL=immutable.d.ts.map