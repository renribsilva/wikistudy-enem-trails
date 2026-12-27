import { validateAllData } from "./validation/run.js";
try {
    validateAllData();
    console.log("Todas as validações passaram!");
}
catch (error) {
    console.error("Falha na validação dos dados:");
    if (error instanceof Error) {
        console.error(error.message);
    }
    else {
        console.error(error);
    }
    throw error;
}
//# sourceMappingURL=validate.js.map