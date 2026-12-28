# WikiStudy ENEM Trails

Biblioteca com a Matriz de Referência do ENEM e um mapa de conceitos e tópicos baseado nos PCN+ Ensino Médio, para montar trilhas de estudo.

> Versão 2 em construção. A estrutura anterior (trilhas, módulos e unidades por habilidade) foi removida.

## Organização

- **Conceito** (PCN+): ponto de entrada do estudante. Cada um pertence a um dos três eixos do PCN+ (`pcnCompetency`).
- **Tópico**: parte de um conceito, com palavras-chave e as habilidades do ENEM que desenvolve (`skills`).
- **Matriz do ENEM**: áreas, competências e habilidades.

Os ids de conceitos e tópicos são hashes gerados uma única vez, registrados em `src/ids/`. Nunca mudam.

A ligação entre tópicos e habilidades é uma proposta deste projeto; não está nos PCN+.

## Estado atual

Apenas Linguagens (LC): 2 conceitos e 14 tópicos.

## Instalação

```bash
npm install github:renribsilva/wikistudy-enem-trails
```

## Exemplo

```ts
import {
  getConcepts,
  getTopicsByConcept,
  getConceptCoverage,
} from "wikistudy-enem-trails";

const [concept] = getConcepts("LC");
const topics = getTopicsByConcept(concept.id);

// A plataforma guarda os ids dos tópicos concluídos.
const done = [topics[0].id];

getConceptCoverage(concept.id, done);
// { conceptId: "471316cd", done: 1, total: 8, ratio: 0.125 }
```

## API

`area` é `"LC"`, `"CH"`, `"CN"` ou `"MT"`. A matriz cobre as quatro; conceitos e tópicos, por enquanto, só `"LC"`.

Quando não há resultado, funções de lista retornam `[]` e as de item único retornam `undefined`. Os dados são somente leitura.

### Matriz do ENEM

| Função | Retorna |
|---|---|
| `getAreas()` | áreas, com `code` e `name` |
| `getArea(area)` | uma área, com competências e habilidades |
| `getCompetencies()` | competências de todas as áreas |
| `getCompetencies(area)` | competências da área |
| `getCompetency(area, "LC_C1")` | uma competência |
| `getSkills()` | habilidades de todas as áreas |
| `getSkills(area)` | habilidades da área |
| `getSkillsByCompetence(area, 1)` | habilidades da competência de número 1 |
| `getSkillByCode("LC_H1")` | uma habilidade |

A matriz completa também está em `enemMatrix`.

### Conceitos e tópicos

| Função | Retorna |
|---|---|
| `getConcepts()` | conceitos de todas as áreas |
| `getConcepts(area)` | conceitos da área |
| `getTopics()` | tópicos de todas as áreas |
| `getTopics(area)` | tópicos da área |
| `getConceptById(id)` | um conceito |
| `getTopicsByConcept(conceptId)` | tópicos do conceito |
| `getTopicById(id)` | um tópico |
| `getConceptByTopic(topicId)` | o conceito do tópico |
| `getConceptsBySkill("LC_H1")` | `[{ concept, topics }]` |
| `getConceptsByCompetency(area, 1)` | `[{ concept, topics }]` |
| `getSkillsByConcept(conceptId)` | habilidades que o conceito desenvolve |

Em `[{ concept, topics }]`, `topics` traz apenas os tópicos que desenvolvem a habilidade ou competência pedida.

### Cobertura

| Função | Retorna |
|---|---|
| `getConceptCoverage(conceptId, idsConcluidos)` | `{ conceptId, done, total, ratio }` |
| `getSkillCoverage("LC_H1", idsConcluidos)` | `{ skill, done, total, ratio }` |
| `getCompetencyCoverage(area, 1, idsConcluidos)` | `{ ratio, skills }` |

- `ratio` vai de 0 a 1.
- A cobertura indica quantos tópicos foram concluídos, não o domínio do assunto. O pacote não guarda dados do estudante.
- Na habilidade, `ratio` é `null` até ela ser marcada como completa em `src/progress/mappedSkills.ts`.
- Na competência, `ratio` é a média das habilidades, e é `null` se alguma delas não tiver porcentagem.

### Validação e schemas

`validateAllData()` e `validateEnemMatrix(matrix)` lançam erro em caso de inconsistência. `ConceptSchema`, `TopicSchema` e `PcnCompetencySchema` são schemas Zod.

## Desenvolvimento

```bash
npm test         # compila e testa
npm run validate # valida os dados
```

## Licença

GPL-2.0
