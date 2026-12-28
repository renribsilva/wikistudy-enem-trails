import matrixData from "./data.json" with { type: "json" };
import { EnemMatrixSchema } from "../schemas/matrix/index.js";
import { validateEnemMatrix } from "../validation/matrix.js";
import { deepFreeze } from "../utils/immutable.js";
export const enemMatrix = deepFreeze(EnemMatrixSchema.parse(matrixData));
validateEnemMatrix(enemMatrix);
export default enemMatrix;
//# sourceMappingURL=data.js.map