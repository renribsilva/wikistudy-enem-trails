import { enemMatrix } from "../matrix/index.js";
import { getTrails } from "../trails/index.js";

import { validateEnemMatrix } from "./matrix.js";
import { validateLearningTrail } from "./trails.js";
import { validateSkillCoverage } from "./coverage.js";

/**
 * Verifica se existem identificadores duplicados em uma coleção.
 *
 * Lança um erro caso encontre duplicidades.
 */
function validateUniqueIds<T extends { readonly id: string }>(
  items: readonly T[],
  entityName: string
): void {
  const ids = new Set<string>();
  const duplicates = new Set<string>();

  for (const item of items) {
    if (ids.has(item.id)) {
      duplicates.add(item.id);
    }

    ids.add(item.id);
  }

  if (duplicates.size > 0) {
    throw new Error(
      [
        `Foram encontrados identificadores duplicados em ${entityName}:`,
        ...Array.from(duplicates).map((id) => `- "${id}"`),
      ].join("\n")
    );
  }
}

/**
 * Executa todas as validações do pacote.
 *
 * Ordem de execução:
 * 1. Matriz do ENEM;
 * 2. Validação estrutural e semântica das trilhas;
 * 3. Identificadores das trilhas, módulos, unidades e tópicos;
 * 4. Um módulo por habilidade.
 *
 * Lança um erro caso alguma validação falhe.
 */
export function validateAllData(): void {
  // ==========================================================
  // MATRIZ DO ENEM
  // ==========================================================

  validateEnemMatrix(enemMatrix);

  // ==========================================================
  // DADOS DAS TRILHAS
  // ==========================================================

  const trails = getTrails();

  // ==========================================================
  // VALIDAÇÃO DAS TRILHAS
  // ==========================================================

  for (const trail of trails) {
    validateLearningTrail(trail);
  }

  // ==========================================================
  // COLETA DOS DADOS
  // ==========================================================

  const modules = trails.flatMap(
    (trail) => trail.modules
  );

  const units = modules.flatMap(
    (module) => module.units
  );

  const topics = units.flatMap(
    (unit) => unit.topics
  );

  // ==========================================================
  // IDENTIFICADORES
  // ==========================================================

  validateUniqueIds(trails, "trilhas");
  validateUniqueIds(modules, "módulos");
  validateUniqueIds(units, "unidades");
  validateUniqueIds(topics, "tópicos");

  // ==========================================================
  // UM MÓDULO POR HABILIDADE
  // ==========================================================

  validateSkillCoverage(trails);
}
