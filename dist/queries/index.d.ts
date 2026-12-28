import type { Module, Theme, ThematicUnit, ThematicUnitTopic } from "../schemas/index.js";
export declare function getModules(): readonly Module[];
export declare function getModuleById(id: string): Module | undefined;
export declare function getThemes(): readonly Theme[];
export declare function getThemeById(id: string): Theme | undefined;
export declare function getThemesByModule(moduleId: string): readonly Theme[];
export declare function getThematicUnits(): readonly ThematicUnit[];
export declare function getThematicUnitById(id: string): ThematicUnit | undefined;
export declare function getThematicUnitsByTheme(themeId: string): readonly ThematicUnit[];
export declare function getThematicUnitTopics(): readonly ThematicUnitTopic[];
export declare function getThematicUnitTopicById(id: string): ThematicUnitTopic | undefined;
export declare function getThematicUnitTopicsByUnit(thematicUnitId: string): readonly ThematicUnitTopic[];
/** Todos os tópicos das unidades temáticas de um tema. */
export declare function getThematicUnitTopicsByTheme(themeId: string): readonly ThematicUnitTopic[];
/** Tema ao qual pertence um tópico de unidade temática. */
export declare function getThemeByThematicUnitTopic(topicId: string): Theme | undefined;
/** Unidades de conceitos que devem ser vistas antes da unidade. */
export declare function getPrerequisiteUnits(thematicUnitId: string): readonly ThematicUnit[];
//# sourceMappingURL=index.d.ts.map