import matrixData from "./data.json" with { type: "json" };
import { EnemMatrixSchema } from "../schemas/matrix/index.js";
import { validateEnemMatrix } from "../validation/index.js";
export const enemMatrix = EnemMatrixSchema.parse(matrixData);
validateEnemMatrix(enemMatrix);
export default enemMatrix;
//# sourceMappingURL=data.js.map