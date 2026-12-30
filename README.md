# WikiStudy ENEM Trails

Biblioteca TypeScript de dados educacionais, organização pedagógica e consultas relacionadas à Matriz de Referência do Exame Nacional do Ensino Médio (ENEM).

O pacote disponibiliza uma estrutura que relaciona a Matriz do ENEM a uma organização hierárquica de conteúdos de aprendizagem. Seu objetivo é fornecer uma base estruturada para desenvolver, organizar e acompanhar trilhas de aprendizagem orientadas ao desenvolvimento de competências e habilidades.

## Objetivos

O WikiStudy ENEM Trails tem como objetivos:

- Disponibilizar a Matriz de Referência do ENEM de forma estruturada e consultável.
- Organizar conteúdos pedagógicos em uma hierarquia de módulos, temas, unidades temáticas e tópicos.
- Relacionar tópicos de aprendizagem às habilidades da Matriz do ENEM.
- Permitir consultas e navegação entre os elementos da estrutura pedagógica.
- Calcular indicadores de cobertura de conteúdos, habilidades e competências.
- Validar a integridade estrutural e as referências entre os dados.

O pacote funciona como uma biblioteca de dados e lógica de domínio. A implementação de interfaces, atividades, avaliações, usuários e armazenamento do progresso pertence às aplicações que o utilizam.

## Instalação

```bash
npm install github:renribsilva/wikistudy-enem-trails
```

## Organização dos dados

A biblioteca possui duas estruturas principais: a Matriz de Referência do ENEM e o conteúdo pedagógico.

### Matriz de Referência do ENEM

A matriz disponibiliza as quatro áreas do conhecimento:

| Código | Área |
|---|---|
| `LC` | Linguagens, Códigos e suas Tecnologias |
| `CH` | Ciências Humanas e suas Tecnologias |
| `CN` | Ciências da Natureza e suas Tecnologias |
| `MT` | Matemática e suas Tecnologias |

Cada área contém competências, e cada competência reúne habilidades identificadas por códigos, como `LC_H1`.

A matriz é disponibilizada independentemente do desenvolvimento dos conteúdos pedagógicos. Assim, uma habilidade pode estar cadastrada na matriz mesmo que ainda não possua tópicos de aprendizagem associados.

### Estrutura pedagógica

Os conteúdos são organizados hierarquicamente:

```text
Module
└── Theme
    └── ThematicUnit
        └── ThematicUnitTopic
```

Cada elemento possui uma responsabilidade específica.

| Elemento | Descrição |
|---|---|
| `Module` | Agrupa grandes conjuntos de aprendizagem. |
| `Theme` | Organiza os conteúdos de um módulo em temas. |
| `ThematicUnit` | Divide um tema em unidades temáticas de estudo. |
| `ThematicUnitTopic` | Representa um tópico específico de aprendizagem dentro de uma unidade temática. |

Os relacionamentos são estabelecidos por identificadores:

- Um tema pertence a um módulo.
- Uma unidade temática pertence a um tema.
- Um tópico pertence a uma unidade temática.

Os elementos também possuem propriedades de ordenação (`order`), permitindo preservar a sequência de apresentação dentro de seus respectivos agrupamentos.

### Tópicos e habilidades do ENEM

Cada `ThematicUnitTopic` pode conter:

- `id`: identificador único do tópico.
- `thematicUnitId`: identificador da unidade temática à qual pertence.
- `title`: título do tópico.
- `keywords`: palavras-chave relacionadas ao conteúdo.
- `skills`: códigos das habilidades do ENEM relacionadas ao tópico.
- `order`: posição do tópico dentro da unidade temática.

A associação entre tópicos e habilidades permite relacionar a organização pedagógica à Matriz do ENEM.

Essa associação representa o mapeamento pedagógico proposto pelo projeto, não uma classificação oficial publicada pelo INEP.

## Consultas

### Matriz do ENEM

Sem `area`, `getCompetencies` e `getSkills` retornam os itens de todas as áreas.

| Função | Descrição |
|---|---|
| `getAreas()` | Áreas, com `code` e `name`. |
| `getArea(area)` | Uma área, com competências e habilidades. |
| `getCompetencies(area?)` | Competências. |
| `getCompetency(area, "LC_C1")` | Uma competência. |
| `getSkills(area?)` | Habilidades. |
| `getSkillsByCompetence(area, 1)` | Habilidades da competência de número 1. |
| `getSkillByCode("LC_H1")` | Uma habilidade. |

O pacote disponibiliza funções para navegar pelos dados sem exigir que a aplicação consumidora implemente novamente os relacionamentos entre os elementos.

### Módulos

| Função | Descrição |
|---|---|
| `getModules()` | Retorna todos os módulos. |
| `getModuleById(id)` | Retorna um módulo pelo identificador. |

### Temas

| Função | Descrição |
|---|---|
| `getThemes()` | Retorna todos os temas. |
| `getThemeById(id)` | Retorna um tema pelo identificador. |
| `getThemesByModule(moduleId)` | Retorna os temas de um módulo. |

### Unidades temáticas

| Função | Descrição |
|---|---|
| `getThematicUnits()` | Retorna todas as unidades temáticas. |
| `getThematicUnitById(id)` | Retorna uma unidade temática pelo identificador. |
| `getThematicUnitsByTheme(themeId)` | Retorna as unidades temáticas de um tema. |

### Pré-requisitos

| Função | Descrição |
|---|---|
| `getPrerequisiteUnits(thematicUnitId)` | Retorna as unidades de conceitos a ver antes da unidade. |

Cada unidade temática informa a sua origem em `source`: `"PCN"` é a unidade tirada das tabelas ou listas de conteúdo do PCN+, e `"autor"` foi acrescentada pelo autor do pacote. A divisão em tópicos, as habilidades e os pré-requisitos são sempre propostas do pacote.

Cada unidade temática pode indicar, em `prerequisiteUnitIds`, os conceitos que introduzem o seu conteúdo. É uma indicação: a aplicação decide se recomenda ou exige.

### Tópicos das unidades temáticas

| Função | Descrição |
|---|---|
| `getThematicUnitTopics()` | Retorna todos os tópicos. |
| `getThematicUnitTopicById(id)` | Retorna um tópico pelo identificador. |
| `getThematicUnitTopicsByUnit(thematicUnitId)` | Retorna os tópicos de uma unidade temática. |
| `getThematicUnitTopicsByTheme(themeId)` | Retorna todos os tópicos pertencentes às unidades temáticas de um tema. |
| `getThemeByThematicUnitTopic(topicId)` | Retorna o tema ao qual pertence determinado tópico. |

### Exemplo de consulta

```ts
import {
  getModules,
  getThemesByModule,
  getThematicUnitsByTheme,
  getThematicUnitTopicsByUnit,
} from "wikistudy-enem-trails";

// Recupera os módulos disponíveis.
const modules = getModules();

const module = modules[0];

if (module) {
  // Recupera os temas do módulo.
  const themes = getThemesByModule(module.id);

  const theme = themes[0];

  if (theme) {
    // Recupera as unidades temáticas do tema.
    const units = getThematicUnitsByTheme(theme.id);

    const unit = units[0];

    if (unit) {
      // Recupera os tópicos da unidade temática.
      const topics = getThematicUnitTopicsByUnit(unit.id);

      console.log(topics);
    }
  }
}
```

## Cobertura e progresso

A biblioteca disponibiliza funções para calcular indicadores de cobertura dos conteúdos pedagógicos.

Essas funções recebem os identificadores dos tópicos concluídos e calculam os resultados com base nas associações cadastradas.

O pacote não armazena informações individuais dos estudantes. A persistência dos tópicos concluídos deve ser implementada pela aplicação consumidora.

### Tempo de estudo

Cada tópico tem `minStudyMinutes`: 15, 30, 45 ou 60 minutos. É uma estimativa do tempo mínimo para o primeiro estudo, sem revisões nem exercícios extras. O PCN+ não informa tempos.

| Minutos | Tipo de tópico |
| --- | --- |
| 15 | Um conceito ou item pontual |
| 30 | Um conceito com aplicação em textos |
| 45 | Vários conceitos relacionados ou comparações |
| 60 | Assunto amplo, que pede prática |

```ts
getStudyTime(filtro?)
```

Soma os minutos dos tópicos, contando cada um uma só vez. O filtro aceita `moduleId`, `themeId`, `thematicUnitId`, `skill` e `language`, que podem ser combinados. Informe `language` para não somar os dois idiomas de língua estrangeira. As unidades de conceitos não têm tópicos e não entram no total.

### Unidades programáveis

```ts
getSchedulableUnits(filtro?)
```

Lista o que um planejador pode agendar: os tópicos pendentes e os pré-requisitos pendentes de que eles dependem. O filtro aceita `language` e `doneIds` (tópicos e unidades de conceitos já concluídos).

| Campo | Conteúdo |
| --- | --- |
| `id` | identificador do tópico ou da unidade de conceitos |
| `type` | `"topic"` ou `"prerequisite"` |
| `moduleId`, `themeId`, `thematicUnitId` | posição no conteúdo |
| `durationInMinutes` | tempo mínimo, sempre múltiplo de 15 |
| `skills` | habilidades (vazio nos pré-requisitos) |
| `prerequisiteIds` | o que precisa vir antes |

Cada pré-requisito aparece uma só vez e dura 15 minutos. Uma unidade de conceitos de que nenhum tópico pendente depende não entra. A biblioteca não calcula prioridades nem conhece o planejador.

### Metadados

```ts
getMetadata(language?)
```

Retorna a versão, a referência e o total de módulos, temas, unidades temáticas, tópicos e minutos de estudo. Em `modules`, traz os mesmos números por módulo, tema e unidade temática:

```ts
const metadata = getMetadata("en");

metadata.studyMinutes; // curso todo
metadata.modules[0].themes[0].thematicUnits[0].counts.topics;
```

Os números são calculados a partir do conteúdo. Sem `language`, os dois idiomas de língua estrangeira entram nas somas.

### Idioma de língua estrangeira

As unidades que valem para um só idioma têm `language` (`"en"` ou `"es"`). Passe o idioma do estudante em `language` para que as unidades do outro idioma fiquem fora da cobertura. Sem ele, todas entram.

### Cobertura de habilidades

```ts
getSkillCoverage(skill, doneIds, language?)
```

Calcula a cobertura dos tópicos associados a uma habilidade do ENEM.

Parâmetros:

- `skill`: código da habilidade, como `"LC_H1"`.
- `doneIds`: identificadores dos tópicos concluídos.

Retorna:

```ts
{
  skill: string;
  done: number;
  total: number;
  ratio: number | null;
}
```

### Cobertura de competências

```ts
getCompetencyCoverage(area, competence, doneIds, language?)
```

Calcula a cobertura de uma competência a partir das habilidades que a compõem.

Parâmetros:

- `area`: código da área do conhecimento.
- `competence`: número da competência.
- `doneIds`: identificadores dos tópicos concluídos.

Retorna:

```ts
{
  ratio: number | null;
  skills: SkillCoverage[];
}
```

O resultado apresenta a cobertura individual das habilidades e a média da competência.

A cobertura da competência será `null` quando alguma de suas habilidades ainda não possuir um mapeamento considerado completo.

### Cobertura de temas

```ts
getThemeCoverage(themeId, doneIds, language?)
```

Calcula a proporção concluída de um tema. Nos temas de conceitos, que não têm tópicos, conta as unidades temáticas (passe os ids das unidades em `doneIds`). Nos demais, conta os tópicos.

Retorna:

```ts
{
  themeId: string;
  done: number;
  total: number;
  ratio: number | null;
}
```

Quando o tema não tem itens a concluir, `ratio` será `null`.

### Interpretação dos indicadores

Os valores de `ratio` representam proporções entre `0` e `1`.

Por exemplo:

- `0`: nenhum tópico concluído.
- `0.5`: metade dos tópicos concluída.
- `1`: todos os tópicos concluídos.
- `null`: não há dados suficientes para calcular a cobertura.

A cobertura indica a conclusão dos tópicos cadastrados, não o domínio efetivo do estudante sobre determinado conteúdo.

## Validação dos dados

O pacote possui mecanismos de validação para verificar a consistência da Matriz do ENEM e da estrutura pedagógica.

`validateAllData()` valida tudo, e `validateEnemMatrix(matrix)` apenas a matriz.

A validação verifica:

- Conformidade dos registros com seus respectivos schemas.
- Unicidade dos identificadores.
- Unicidade das posições dentro de cada agrupamento.
- Existência dos módulos referenciados pelos temas.
- Existência dos temas referenciados pelas unidades temáticas.
- Existência das unidades temáticas referenciadas pelos tópicos.
- Existência das habilidades do ENEM associadas aos tópicos.
- Ausência de habilidades duplicadas dentro de um mesmo tópico.

Também é possível identificar habilidades que ainda não possuem tópicos associados ou cujo mapeamento pedagógico ainda não foi marcado como completo.

A ausência de conteúdo para determinada habilidade não é, por si só, considerada um erro estrutural.

### Schemas e tipos

Os schemas são implementados com Zod e disponibilizados para validação dos dados.

Entre os principais estão:

- `ModuleSchema`
- `ThemeSchema`
- `ThematicUnitSchema`
- `ThematicUnitTopicSchema`
- `EnemMatrixSchema`
- `EnemAreaSchema`
- `EnemCompetencySchema`
- `EnemSkillSchema`

Os respectivos tipos TypeScript também são exportados pelo pacote.

## Utilização da biblioteca

O pacote pode ser utilizado como camada de dados e domínio em aplicações educacionais.

Uma aplicação consumidora pode utilizar a biblioteca para:

1. Consultar as áreas, competências e habilidades do ENEM.
2. Construir interfaces a partir da hierarquia pedagógica.
3. Apresentar módulos, temas, unidades temáticas e tópicos.
4. Relacionar conteúdos às habilidades da matriz.
5. Registrar externamente os tópicos concluídos pelos estudantes.
6. Calcular indicadores de cobertura.
7. Acompanhar o desenvolvimento da estrutura pedagógica.

A biblioteca não impõe uma tecnologia específica para a aplicação consumidora, banco de dados, interface ou mecanismo de autenticação.

## Estado do projeto

O projeto está em desenvolvimento contínuo.

A Matriz de Referência do ENEM contempla as quatro áreas do conhecimento. A estrutura pedagógica está sendo construída progressivamente, com desenvolvimento inicial concentrado em Linguagens, Códigos e suas Tecnologias.

Portanto, nem todas as habilidades da matriz possuem tópicos de aprendizagem associados.

A expansão do conteúdo pedagógico ocorre gradualmente, preservando a estrutura hierárquica e o relacionamento com as habilidades do ENEM.

## Desenvolvimento

### Requisitos

- Node.js
- npm

### Instalação das dependências

```bash
npm install
```

### Compilação

```bash
npm run build
```

### Validação

```bash
npm run validate
```

### Testes

```bash
npm test
```

A compilação gera os arquivos JavaScript e as declarações de tipos TypeScript no diretório `dist/`.

## Licença

Este projeto está licenciado sob a GNU General Public License v2.0 (GPL-2.0).
