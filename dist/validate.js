import { getGaps, validateAllData } from "./validation/run.js";
try {
    validateAllData();
    console.log("Todas as validações passaram!");
    const gaps = getGaps();
    const show = (label, items) => {
        if (items.length > 0) {
            console.log(`\n${label} (${items.length}): ${items.join(", ")}`);
        }
    };
    show("Conceitos sem tópicos", gaps.conceptsWithoutTopics);
    show("Habilidades sem tópicos", gaps.skillsWithoutTopics);
    show("Habilidades com mapeamento incompleto", gaps.incompleteSkills);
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