# WikiStudy ENEM Trails

Biblioteca TypeScript para organização e consulta de trilhas de aprendizagem baseadas na Matriz de Referência do Exame Nacional do Ensino Médio (ENEM).

O pacote disponibiliza estruturas e funções para consultar áreas do conhecimento, competências, habilidades e percursos de aprendizagem organizados em trilhas, módulos e unidades.

A biblioteca utiliza TypeScript e Zod para estruturar e validar os dados, mantendo a organização pedagógica vinculada à Matriz de Referência do ENEM.

## Cobertura atual

| Área | Matriz | Trilhas |
|---|---|---|
| Linguagens, Códigos e suas Tecnologias (`LC`) | 9 competências, 30 habilidades | 9 trilhas |
| Ciências Humanas e suas Tecnologias (`CH`) | 6 competências, 30 habilidades | Ainda não disponíveis |
| Ciências da Natureza e suas Tecnologias (`CN`) | 8 competências, 30 habilidades | Ainda não disponíveis |
| Matemática e suas Tecnologias (`MT`) | 7 competências, 30 habilidades | Ainda não disponíveis |

Atualmente, a área de Linguagens possui nove trilhas, uma para cada competência. Cada trilha organiza suas habilidades em módulos, e cada módulo contém unidades de aprendizagem identificadas por um identificador e um título.

A biblioteca disponibiliza a estrutura dos percursos, mas não fornece conteúdos ou atividades de aprendizagem associados às unidades.

---

# Instalação

Instale o pacote utilizando npm:

```bash
npm install wikistudy-enem-trails
```

# Importação

As funcionalidades podem ser importadas diretamente da raiz do pacote.

```ts
import {
  enemMatrix,

  // Matriz do ENEM
  getAreas,
  getArea,
  getCompetencies,
  getSkills,
  getSkillsByCompetence,
  getSkillByCode,

  // Trilhas
  getTrails,
  getTrailById,
  getTrailsByArea,
  getTrailsByCompetence,
  getTrailsBySkill,

  // Módulos
  getModules,
  getModulesByTrail,
  getModuleById,
  getModuleBySkill,

  // Unidades
  getUnits,
  getUnitsByModule,
  getUnitById,

  // Validação
  validateAllData,
  validateEnemMatrix,
  validateLearningTrail,
} from "wikistudy-enem-trails";
```

Os tipos TypeScript também estão disponíveis:

```ts
import type {
  EnemAreaCode,
  EnemCompetency,
  EnemSkill,
  EnemArea,
  EnemMatrix,

  LearningTrail,
  LearningModule,
  LearningUnit,

  LearningMaterial,
  LearningMaterialType,
  LearningQuestion,
  LearningQuestionType,
  LearningQuestionOption,
  LearningEvaluation,
  LearningEvaluationCriterion,
  LearningActivity,
  LearningActivityType,

  ReadonlyLearningTrail,
  ReadonlyLearningModule,
  ReadonlyLearningUnit,
} from "wikistudy-enem-trails";
```

---

# API

## 1. Matriz de Referência do ENEM

A matriz está organizada em quatro áreas do conhecimento:

| Código | Área |
|---|---|
| `LC` | Linguagens, Códigos e suas Tecnologias |
| `CH` | Ciências Humanas e suas Tecnologias |
| `CN` | Ciências da Natureza e suas Tecnologias |
| `MT` | Matemática e suas Tecnologias |

### `enemMatrix`

Disponibiliza o objeto completo da Matriz de Referência do ENEM.

```ts
import { enemMatrix } from "wikistudy-enem-trails";

console.log(enemMatrix);
```

### `getAreas()`

Retorna as áreas do conhecimento cadastradas.

```ts
import { getAreas } from "wikistudy-enem-trails";

const areas = getAreas();
```

### `getArea(code)`

Retorna os dados de uma área específica.

```ts
import { getArea } from "wikistudy-enem-trails";

const linguagens = getArea("LC");
```

### `getCompetencies(areaCode)`

Retorna as competências de uma área.

```ts
import { getCompetencies } from "wikistudy-enem-trails";

const competencies = getCompetencies("LC");
```

### `getSkills(areaCode)`

Retorna todas as habilidades de uma área.

```ts
import { getSkills } from "wikistudy-enem-trails";

const skills = getSkills("LC");
```

### `getSkillsByCompetence(areaCode, competence)`

Retorna as habilidades relacionadas a determinada competência.

```ts
import { getSkillsByCompetence } from "wikistudy-enem-trails";

const skills = getSkillsByCompetence("LC", 1);
```

### `getSkillByCode(code)`

Localiza uma habilidade pelo código.

```ts
import { getSkillByCode } from "wikistudy-enem-trails";

const skill = getSkillByCode("LC_H1");
```

---

## 2. Trilhas de aprendizagem

As trilhas representam percursos pedagógicos organizados a partir das áreas, competências e habilidades da Matriz de Referência do ENEM.

Cada trilha possui:

| Propriedade | Descrição |
|---|---|
| `id` | Identificador único da trilha. |
| `title` | Título da trilha. |
| `area` | Código da área do conhecimento. |
| `competencies` | Números das competências relacionadas. |
| `skills` | Códigos das habilidades contempladas. |
| `modules` | Módulos de aprendizagem da trilha. |

### Trilhas disponíveis

| Identificador | Título | Habilidades |
|---|---|---|
| `lc-c1-trilha` | Linguagens e sistemas de comunicação | H1 a H4 |
| `lc-c2-trilha` | Língua estrangeira moderna | H5 a H8 |
| `lc-c3-trilha` | Linguagem corporal | H9 a H11 |
| `lc-c4-trilha` | Arte e diversidade cultural | H12 a H14 |
| `lc-c5-trilha` | Texto literário | H15 a H17 |
| `lc-c6-trilha` | Organização do texto | H18 a H20 |
| `lc-c7-trilha` | Argumentação e persuasão | H21 a H24 |
| `lc-c8-trilha` | Variação linguística | H25 a H27 |
| `lc-c9-trilha` | Tecnologias da comunicação e informação | H28 a H30 |

### `getTrails()`

Retorna todas as trilhas cadastradas.

```ts
import { getTrails } from "wikistudy-enem-trails";

const trails = getTrails();
```

### `getTrailById(id)`

Localiza uma trilha pelo identificador.

Retorna a trilha encontrada ou `undefined`.

```ts
import { getTrailById } from "wikistudy-enem-trails";

const trail = getTrailById("lc-c1-trilha");
```

### `getTrailsByArea(area)`

Retorna as trilhas associadas a determinada área do conhecimento.

```ts
import { getTrailsByArea } from "wikistudy-enem-trails";

const trails = getTrailsByArea("LC");
```

### `getTrailsByCompetence(area, competence)`

Retorna as trilhas relacionadas a determinada competência de uma área.

```ts
import { getTrailsByCompetence } from "wikistudy-enem-trails";

const trails = getTrailsByCompetence("LC", 1);
```

### `getTrailsBySkill(skillCode)`

Retorna as trilhas que contemplam determinada habilidade.

```ts
import { getTrailsBySkill } from "wikistudy-enem-trails";

const trails = getTrailsBySkill("LC_H1");
```

---

## 3. Módulos de aprendizagem

Os módulos organizam as habilidades contempladas por uma trilha em conjuntos de unidades de aprendizagem.

Cada módulo possui:

| Propriedade | Descrição |
|---|---|
| `id` | Identificador único do módulo. |
| `title` | Título do módulo. |
| `skills` | Habilidades relacionadas ao módulo. |
| `units` | Unidades de aprendizagem do módulo. |

### `getModules()`

Retorna todos os módulos cadastrados.

```ts
import { getModules } from "wikistudy-enem-trails";

const modules = getModules();
```

### `getModulesByTrail(trailId)`

Retorna os módulos pertencentes a determinada trilha.

```ts
import { getModulesByTrail } from "wikistudy-enem-trails";

const modules = getModulesByTrail("lc-c1-trilha");
```

### `getModuleById(id)`

Localiza um módulo pelo identificador.

Retorna o módulo encontrado ou `undefined`.

```ts
import { getModuleById } from "wikistudy-enem-trails";

const module = getModuleById("lc-h1-modulo");
```

### `getModuleBySkill(skillCode)`

Localiza o módulo associado a determinada habilidade.

Retorna o módulo encontrado ou `undefined`.

```ts
import { getModuleBySkill } from "wikistudy-enem-trails";

const module = getModuleBySkill("LC_H1");
```

---

## 4. Unidades de aprendizagem

As unidades representam os tópicos que compõem um módulo de aprendizagem.

Cada unidade possui somente duas propriedades:

| Propriedade | Descrição |
|---|---|
| `id` | Identificador único da unidade. |
| `title` | Título do tópico de aprendizagem. |

As unidades são organizadas dentro dos módulos e podem representar etapas de progressão na aprendizagem.

### `getUnits()`

Retorna todas as unidades cadastradas.

```ts
import { getUnits } from "wikistudy-enem-trails";

const units = getUnits();
```

### `getUnitsByModule(moduleId)`

Retorna as unidades pertencentes a determinado módulo.

```ts
import { getUnitsByModule } from "wikistudy-enem-trails";

const units = getUnitsByModule("lc-h1-modulo");
```

### `getUnitById(id)`

Localiza uma unidade pelo identificador.

Retorna a unidade encontrada ou `undefined`.

```ts
import { getUnitById } from "wikistudy-enem-trails";

const unit = getUnitById("lc-h1-t1");
```

---

# Validação

A biblioteca disponibiliza funções para verificar a integridade estrutural e semântica dos dados.

| Função | Descrição |
|---|---|
| `validateAllData()` | Executa todas as validações do pacote. |
| `validateEnemMatrix(matrix)` | Valida a estrutura da Matriz de Referência. |
| `validateLearningTrail(trail)` | Valida a estrutura e as referências de uma trilha. |

### `validateAllData()`

Executa a validação completa dos dados da biblioteca.

A validação contempla:

- Estrutura da Matriz de Referência do ENEM;
- Identificadores duplicados de trilhas;
- Identificadores duplicados de módulos;
- Identificadores duplicados de unidades;
- Existência das competências referenciadas;
- Existência das habilidades referenciadas;
- Compatibilidade das habilidades com a área da trilha;
- Compatibilidade das habilidades com as competências declaradas;
- Correspondência entre as habilidades dos módulos e as habilidades declaradas na trilha.

```ts
import { validateAllData } from "wikistudy-enem-trails";

validateAllData();
```

As funções de validação lançam erros quando encontram inconsistências.

A validação verifica a estrutura e a integridade das referências. Ela não avalia a qualidade pedagógica dos títulos ou dos percursos.

---

# Imutabilidade dos dados

Os dados das trilhas, módulos e unidades são disponibilizados como estruturas somente para leitura.

A biblioteca utiliza dois mecanismos complementares:

- Tipos `readonly` no TypeScript;
- `Object.freeze()` recursivo em tempo de execução.

Isso impede que consumidores modifiquem os dados internos da biblioteca.

Os tipos públicos específicos para os retornos imutáveis são:

| Tipo | Descrição |
|---|---|
| `ReadonlyLearningTrail` | Trilha com propriedades e estruturas aninhadas somente para leitura. |
| `ReadonlyLearningModule` | Módulo com propriedades e estruturas aninhadas somente para leitura. |
| `ReadonlyLearningUnit` | Unidade com propriedades somente para leitura. |

### Exemplo

```ts
import {
  getTrailById,
} from "wikistudy-enem-trails";

const trail = getTrailById("lc-c1-trilha");

if (trail) {
  console.log(trail.title);

  for (const module of trail.modules) {
    console.log(module.title);

    for (const unit of module.units) {
      console.log(unit.title);
    }
  }
}
```

As consultas podem retornar novos arrays de resultados, mas os objetos internos continuam protegidos contra modificações.

Essa abordagem preserva a integridade dos dados compartilhados e evita cópias desnecessárias das estruturas pedagógicas.

---

# Tipos TypeScript

Os tipos são inferidos diretamente dos schemas Zod, mantendo a validação e a tipagem sincronizadas.

## Matriz do ENEM

| Tipo | Descrição |
|---|---|
| `EnemAreaCode` | Códigos das quatro áreas do ENEM. |
| `EnemCompetency` | Estrutura de uma competência. |
| `EnemSkill` | Estrutura de uma habilidade. |
| `EnemArea` | Estrutura de uma área do conhecimento. |
| `EnemMatrix` | Estrutura completa da matriz. |

## Trilhas de aprendizagem

| Tipo | Descrição |
|---|---|
| `LearningTrail` | Estrutura de uma trilha. |
| `LearningModule` | Estrutura de um módulo. |
| `LearningUnit` | Estrutura de uma unidade. |

## Estruturas complementares

A biblioteca também disponibiliza schemas e tipos para estruturas que podem ser utilizadas em futuras extensões dos percursos de aprendizagem.

| Tipo | Descrição |
|---|---|
| `LearningMaterial` | Estrutura de um material de aprendizagem. |
| `LearningMaterialType` | Tipos de materiais disponíveis. |
| `LearningQuestion` | Estrutura de uma questão. |
| `LearningQuestionType` | Tipos de questões disponíveis. |
| `LearningQuestionOption` | Alternativa de uma questão. |
| `LearningEvaluation` | Estrutura de uma avaliação. |
| `LearningEvaluationCriterion` | Critério de avaliação. |
| `LearningActivity` | Estrutura de uma atividade. |
| `LearningActivityType` | Tipos de atividades disponíveis. |

## Tipos imutáveis

| Tipo | Descrição |
|---|---|
| `ReadonlyLearningTrail` | Representação imutável de uma trilha. |
| `ReadonlyLearningModule` | Representação imutável de um módulo. |
| `ReadonlyLearningUnit` | Representação imutável de uma unidade. |

---

# Exemplo de utilização

O exemplo abaixo demonstra como consultar uma trilha e percorrer seus módulos e unidades.

```ts
import {
  getTrailById,
} from "wikistudy-enem-trails";

const trail = getTrailById("lc-c1-trilha");

if (trail) {
  console.log("Trilha:", trail.title);
  console.log("Área:", trail.area);
  console.log("Competências:", trail.competencies);
  console.log("Habilidades:", trail.skills);

  for (const module of trail.modules) {
    console.log("Módulo:", module.title);
    console.log("Habilidades:", module.skills);

    for (const unit of module.units) {
      console.log("Unidade:", unit.title);
    }
  }
}
```

---

# Estrutura do projeto

```text
src/
├── constants/
├── matrix/
│   ├── areas/
│   ├── competencies/
│   ├── skills/
│   └── index.ts
├── schemas/
│   ├── matrix/
│   ├── trails/
│   └── index.ts
├── trails/
│   ├── data/
│   │   └── lc/
│   └── index.ts
├── types/
│   └── index.ts
├── validation/
│   ├── matrix.ts
│   ├── trails.ts
│   ├── run.ts
│   └── index.ts
├── validate.ts
└── index.ts
```

O diretório `dist/` contém os arquivos JavaScript e as declarações de tipos gerados durante a compilação.

---

# Desenvolvimento

## Clonar o repositório

```bash
git clone https://github.com/renribsilva/wikistudy-enem-trails.git
```

## Entrar no diretório

```bash
cd wikistudy-enem-trails
```

## Instalar as dependências

```bash
npm install
```

## Compilar o projeto

```bash
npm run build
```

## Validar os dados

```bash
npm run validate
```

O comando de validação executa a compilação e, em seguida, as verificações de integridade dos dados.

---

# Tecnologias

- **TypeScript:** tipagem estática e desenvolvimento da biblioteca.
- **Zod:** definição e validação dos schemas.
- **Node.js:** ambiente de execução e compilação.

---

# Licença

Este projeto está licenciado sob a GNU General Public License v2.0 (GPL-2.0).
