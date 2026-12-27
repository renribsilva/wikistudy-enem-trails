# WikiStudy ENEM Trails

Biblioteca TypeScript para organização de trilhas de aprendizagem baseadas na Matriz de Referência do Exame Nacional do Ensino Médio (ENEM).

O pacote disponibiliza estruturas e funções para consultar áreas do conhecimento, competências, habilidades, conhecimentos e percursos de aprendizagem organizados em trilhas, módulos, unidades e atividades.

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

  // Unidades
  getUnits,
  getUnitsByModule,
  getUnitById,

  // Atividades
  getActivities,
  getActivitiesByUnit,
  getActivityById,

  // Conhecimentos — Linguagens
  linguagensKnowledge,
  linguagensGrammar,
  getKnowledgeCategories,
  getKnowledgeTopics,
  getKnowledgeTopicById,
  getKnowledgeTopicsBySkill,
  getKnowledgeSkills,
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

  KnowledgeCategory,
  KnowledgeTopic,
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

Retorna os números das competências identificadas nas habilidades de uma área.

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
  "linguagens-e-sistemas-de-comunicacao"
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
  "linguagens-e-sistemas-de-comunicacao"
);
```

### `getModuleById(id)`

Localiza um módulo pelo identificador.

```ts
import { getModuleById } from "wikistudy-enem-trails";

const module = getModuleById(
  "linguagens-e-sistemas-de-comunicacao"
);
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
  "linguagens-e-sistemas-de-comunicacao"
);
```

### `getUnitById(id)`

Localiza uma unidade pelo identificador.

```ts
import { getUnitById } from "wikistudy-enem-trails";

const unit = getUnitById(
  "linguagens-e-suas-manifestacoes"
);
```

---

## 5. Atividades de aprendizagem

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
  "linguagens-e-suas-manifestacoes"
);
```

### `getActivityById(id)`

Localiza uma atividade pelo identificador.

```ts
import { getActivityById } from "wikistudy-enem-trails";

const activity = getActivityById(
  "introducao-ao-conceito-de-linguagem"
);
```

---

## 6. Conhecimentos — Linguagens

A biblioteca disponibiliza conteúdos organizados por categorias e tópicos de conhecimento.

Esses conteúdos podem ser associados às habilidades da Matriz de Referência, estabelecendo relações pedagógicas entre o que é estudado e as habilidades que se pretende desenvolver.

### `linguagensKnowledge`

Objeto que reúne as categorias de conhecimento cadastradas para Linguagens.

```ts
import { linguagensKnowledge } from "wikistudy-enem-trails";

console.log(linguagensKnowledge);
```

### `linguagensGrammar`

Acessa diretamente a categoria de Gramática e Conhecimentos Linguísticos.

```ts
import { linguagensGrammar } from "wikistudy-enem-trails";

console.log(linguagensGrammar);
```

### `getKnowledgeCategories()`

Retorna todas as categorias de conhecimento cadastradas.

```ts
import { getKnowledgeCategories } from "wikistudy-enem-trails";

const categories = getKnowledgeCategories();
```

### `getKnowledgeTopics()`

Retorna todos os tópicos de conhecimento.

```ts
import { getKnowledgeTopics } from "wikistudy-enem-trails";

const topics = getKnowledgeTopics();
```

### `getKnowledgeTopicById(id)`

Localiza um tópico pelo identificador.

```ts
import { getKnowledgeTopicById } from "wikistudy-enem-trails";

const topic = getKnowledgeTopicById(
  "variacao_linguistica"
);
```

### `getKnowledgeTopicsBySkill(skillCode)`

Retorna os tópicos associados a determinada habilidade.

```ts
import { getKnowledgeTopicsBySkill } from "wikistudy-enem-trails";

const topics = getKnowledgeTopicsBySkill("LC_H25");
```

### `getKnowledgeSkills(topicId)`

Retorna as habilidades associadas a determinado tópico.

```ts
import { getKnowledgeSkills } from "wikistudy-enem-trails";

const skills = getKnowledgeSkills(
  "variacao_linguistica"
);
```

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

## Conhecimentos

| Tipo | Descrição |
|---|---|
| `KnowledgeCategory` | Estrutura de uma categoria de conhecimento. |
| `KnowledgeTopic` | Estrutura de um tópico de conhecimento. |

---

# Exemplo de utilização

O exemplo abaixo demonstra como percorrer a estrutura de uma trilha e acessar seus módulos, unidades e atividades.

```ts
import {
  getTrailById,
} from "wikistudy-enem-trails";

const trail = getTrailById(
  "linguagens-e-sistemas-de-comunicacao"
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
├── areas/
│   └── lc/
│       └── knowledge/
│           ├── grammar.json
│           └── index.ts
├── constants/
│   └── index.ts
├── matrix/
│   ├── areas/
│   │   └── index.ts
│   ├── competencies/
│   │   └── index.ts
│   ├── skills/
│   │   └── index.ts
│   ├── data.json
│   ├── data.ts
│   └── index.ts
├── trails/
│   ├── activities/
│   │   └── lc/
│   │       └── index.ts
│   ├── data/
│   │   └── lc/
│   │       └── index.ts
│   ├── modules/
│   │   └── lc/
│   │       └── index.ts
│   ├── units/
│   │   └── lc/
│   │       └── index.ts
│   └── index.ts
├── types/
│   └── index.ts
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

Os arquivos JavaScript e as declarações de tipos são gerados no diretório `dist/`.

---

# Licença

Este projeto está licenciado sob a licença GNU General Public License v2.0 (GPL-2.0).
