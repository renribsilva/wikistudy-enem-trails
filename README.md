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

Apenas Linguagens (LC): 1 conceito e 8 tópicos.

## Uso

```ts
import { linguagensConcepts, lcTopics } from "wikistudy-enem-trails";

const concept = linguagensConcepts[0];
const topics = lcTopics[concept.id];
```

## Desenvolvimento

```bash
npm test         # compila e testa
npm run validate # valida os dados
```

## Licença

GPL-2.0
