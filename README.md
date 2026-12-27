# WikiStudy ENEM Trails

Biblioteca TypeScript para organização de trilhas de aprendizagem baseadas na Matriz de Referência do Exame Nacional do Ensino Médio (ENEM).

O pacote disponibiliza estruturas e funções para consultar áreas do conhecimento, competências, habilidades e percursos de aprendizagem organizados em trilhas, módulos, unidades e atividades.

## Cobertura atual

| Área | Matriz | Trilhas |
|---|---|---|
| Linguagens (`LC`) | 9 competências, 30 habilidades | 30 habilidades |
| Ciências Humanas (`CH`) | 6 competências, 30 habilidades | ainda não há |
| Ciências da Natureza (`CN`) | 8 competências, 30 habilidades | ainda não há |
| Matemática (`MT`) | 7 competências, 30 habilidades | ainda não há |

As 30 habilidades de Linguagens têm o mesmo formato: um módulo por habilidade, com tópicos em ordem de progressão. As trilhas não incluem conteúdo: em todas as unidades, `content` é uma string vazia e `activities` é uma lista vazia.

## Instalação

```bash
npm install wikistudy-enem-trails
```

## Importação

As funcionalidades podem ser importadas diretamente da raiz do pacote:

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

  // Atividades
  getActivities,
  getActivitiesByUnit,
  getActivityById,

} from "wikistudy-enem-trails";
```

Os tipos TypeScript também estão disponíveis:

```ts
import type {
  EnemAreaCode,
  EnemSkill,
  EnemArea,
  EnemMatrix,

  LearningTrail,
  LearningModule,
  LearningUnit,
  LearningActivity,
  LearningActivityType,

  EnemTrailsPackage,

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

Disponibiliza o objeto completo da Matriz de Referência.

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

Retorna as competências de uma área (código, número e descrição).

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

- Identificador;
- Título;
- Descrição;
- Área do conhecimento;
- Objetivos de aprendizagem;
- Competências relacionadas;
- Habilidades relacionadas;
- Módulos de aprendizagem.

### Trilhas disponíveis

Há uma trilha por competência de Linguagens. Cada módulo corresponde a uma habilidade, e suas unidades são apresentadas em ordem de progressão.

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

```ts
import { getTrailById } from "wikistudy-enem-trails";

const trail = getTrailById(
  "lc-c1-trilha"
);
```

### `getTrailsByArea(area)`

Filtra as trilhas por área do conhecimento.

```ts
import { getTrailsByArea } from "wikistudy-enem-trails";

const trails = getTrailsByArea("LC");
```

### `getTrailsByCompetence(area, competence)`

Retorna as trilhas relacionadas a determinada competência.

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

Os módulos organizam o desenvolvimento dos objetivos de uma trilha em conjuntos de unidades de aprendizagem.

Cada módulo possui:

- Identificador;
- Título;
- Descrição;
- Objetivos;
- Habilidades relacionadas;
- Unidades de aprendizagem.

### `getModules()`

Retorna todos os módulos cadastrados.

```ts
import { getModules } from "wikistudy-enem-trails";

const modules = getModules();
```

### `getModulesByTrail(trailId)`

Retorna os módulos de uma trilha.

```ts
import { getModulesByTrail } from "wikistudy-enem-trails";

const modules = getModulesByTrail(
  "lc-c1-trilha"
);
```

### `getModuleById(id)`

Localiza um módulo pelo identificador.

```ts
import { getModuleById } from "wikistudy-enem-trails";

const module = getModuleById(
  "lc-h1-modulo"
);
```

### `getModuleBySkill(skillCode)`

Retorna o módulo de uma habilidade, com seus tópicos em ordem. Retorna `undefined` quando a habilidade não tem módulo.

```ts
import { getModuleBySkill } from "wikistudy-enem-trails";

const module = getModuleBySkill("LC_H6");

module?.units.forEach((unit) => console.log(unit.title));
```

---

## 4. Unidades de aprendizagem

As unidades organizam os conteúdos e as atividades que compõem um módulo.

Cada unidade possui:

- Identificador;
- Título;
- Descrição;
- Conteúdo;
- Objetivos de aprendizagem;
- Atividades.

### `getUnits()`

Retorna todas as unidades cadastradas.

```ts
import { getUnits } from "wikistudy-enem-trails";

const units = getUnits();
```

### `getUnitsByModule(moduleId)`

Retorna as unidades de um módulo.

```ts
import { getUnitsByModule } from "wikistudy-enem-trails";

const units = getUnitsByModule(
  "lc-h1-modulo"
);
```

### `getUnitById(id)`

Localiza uma unidade pelo identificador.

```ts
import { getUnitById } from "wikistudy-enem-trails";

const unit = getUnitById(
  "lc-h1-t1"
);
```

---

## 5. Atividades de aprendizagem

> Nenhuma trilha inclui atividades. Por isso, `getActivities()` e `getActivitiesByUnit()` retornam listas vazias, e `getActivityById()` retorna `undefined`.

As atividades representam as experiências de aprendizagem propostas dentro das unidades.

A biblioteca possui cinco tipos de atividade:

| Tipo | Descrição |
|---|---|
| `lesson` | Aula ou conteúdo expositivo. |
| `exercise` | Exercício de fixação. |
| `question` | Questão contextualizada. |
| `practice` | Atividade prática. |
| `assessment` | Avaliação da aprendizagem. |

Cada atividade pode conter:

- Identificador;
- Título;
- Descrição;
- Tipo;
- Conteúdo;
- Habilidades relacionadas.

### `getActivities()`

Retorna todas as atividades cadastradas.

```ts
import { getActivities } from "wikistudy-enem-trails";

const activities = getActivities();
```

### `getActivitiesByUnit(unitId)`

Retorna as atividades de uma unidade.

```ts
import { getActivitiesByUnit } from "wikistudy-enem-trails";

const activities = getActivitiesByUnit(
  "lc-h1-t1"
);
```

### `getActivityById(id)`

Localiza uma atividade pelo identificador.

```ts
import { getActivityById } from "wikistudy-enem-trails";

const activity = getActivityById(
  "id-da-atividade"
);
```

---

## 6. Validação

| Função | O que valida |
|---|---|
| `validateAllData()` | Os dados do pacote. |
| `validateEnemMatrix(matrix)` | A matriz. |
| `validateLearningTrail(trail)` | Uma trilha e as habilidades que ela referencia. |

As funções lançam um erro quando encontram inconsistências. A validação confere estrutura e referências, não a qualidade do conteúdo.

---

# Tipos TypeScript

## Matriz do ENEM

| Tipo | Descrição |
|---|---|
| `EnemAreaCode` | Códigos das quatro áreas do ENEM. |
| `EnemSkill` | Estrutura de uma habilidade. |
| `EnemArea` | Estrutura de uma área do conhecimento. |
| `EnemMatrix` | Estrutura completa da matriz. |

## Trilhas de aprendizagem

| Tipo | Descrição |
|---|---|
| `LearningTrail` | Estrutura de uma trilha. |
| `LearningModule` | Estrutura de um módulo. |
| `LearningUnit` | Estrutura de uma unidade. |
| `LearningActivity` | Estrutura de uma atividade. |
| `LearningActivityType` | Tipos de atividades disponíveis. |
| `EnemTrailsPackage` | Estrutura de um pacote de trilhas. |


---

# Exemplo de utilização

O exemplo abaixo demonstra como percorrer a estrutura de uma trilha e acessar seus módulos, unidades e atividades.

```ts
import {
  getTrailById,
} from "wikistudy-enem-trails";

const trail = getTrailById(
  "lc-c1-trilha"
);

if (trail) {
  console.log("Trilha:", trail.title);

  for (const module of trail.modules) {
    console.log("Módulo:", module.title);

    for (const unit of module.units) {
      console.log("Unidade:", unit.title);

      for (const activity of unit.activities) {
        console.log(
          "Atividade:",
          activity.title,
          activity.type
        );
      }
    }
  }
}
```

---

# Estrutura do projeto

```text
src/
├── constants/
├── matrix/                  # Matriz de Referência
├── schemas/                 # esquemas Zod
├── trails/
│   ├── activities/lc/       # atividades (não ligadas às trilhas)
│   ├── data/lc/             # trilhas
│   ├── modules/lc/          # módulos, um por habilidade
│   ├── units/lc/            # unidades (tópicos)
│   └── index.ts
├── types/
├── validation/
├── validate.ts
└── index.ts
```

---

# Desenvolvimento

Clone o repositório:

```bash
git clone https://github.com/renribsilva/wikistudy-enem-trails.git
```

Entre no diretório:

```bash
cd wikistudy-enem-trails
```

Instale as dependências:

```bash
npm install
```

Compile o projeto:

```bash
npm run build
```

Para compilar e validar os dados:

```bash
npm run validate
```

Os arquivos JavaScript e as declarações de tipos são gerados no diretório `dist/`.

---

# Licença

Este projeto está licenciado sob a licença GNU General Public License v2.0 (GPL-2.0).
