import { getSkillsByCompetence } from "../matrix/skills/index.js";
/**
 * Verifica o padrão do pacote:
 * - uma trilha por competência;
 * - um módulo por habilidade, com uma única habilidade cada;
 * - a trilha declara e cobre todas as habilidades da competência.
 *
 * Lança um erro caso encontre inconsistências.
 */
export function validateSkillCoverage(trails) {
    const errors = [];
    const competencies = new Set();
    const covered = new Set();
    for (const trail of trails) {
        for (const module of trail.modules) {
            const [skill] = module.skills;
            if (module.skills.length !== 1 || !skill) {
                errors.push(`Módulo "${module.id}": deve ter exatamente uma habilidade.`);
                continue;
            }
            if (covered.has(skill)) {
                errors.push(`Habilidade "${skill}" aparece em mais de um módulo.`);
            }
            covered.add(skill);
        }
        const moduleSkills = new Set(trail.modules.flatMap((module) => module.skills));
        for (const competence of trail.competencies) {
            const key = `${trail.area} ${competence}`;
            if (competencies.has(key)) {
                errors.push(`Há mais de uma trilha para a competência ${key}.`);
            }
            competencies.add(key);
            for (const { code } of getSkillsByCompetence(trail.area, competence)) {
                if (!trail.skills.includes(code)) {
                    errors.push(`Trilha "${trail.id}": não declara a habilidade "${code}".`);
                }
            }
        }
        for (const skill of trail.skills) {
            if (!moduleSkills.has(skill)) {
                errors.push(`Trilha "${trail.id}": habilidade "${skill}" sem módulo.`);
            }
        }
    }
    if (errors.length > 0) {
        throw new Error([
            "Foram encontradas inconsistências na cobertura das habilidades:",
            ...errors.map((error) => `- ${error}`),
        ].join("\n"));
    }
}
//# sourceMappingURL=coverage.js.map