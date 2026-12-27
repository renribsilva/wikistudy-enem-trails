# WikiStudy ENEM Trails

Biblioteca de dados e estruturas curriculares fundamentadas na Matriz de Referência do Exame Nacional do Ensino Médio (ENEM).

O pacote disponibiliza a matriz de referência e sugestões de trilhas de aprendizagem que funcionam como pontos de partida (*quickstarts*) para orientar o desenvolvimento das competências e habilidades previstas no ENEM.

## Objetivo

O `wikistudy-enem-trails` oferece referências curriculares e sugestões de organização da aprendizagem.

As trilhas são propostas de percursos pedagógicos que relacionam competências e habilidades por meio de módulos e unidades de aprendizagem.

Elas funcionam como orientações iniciais, não como sequências obrigatórias ou estruturas curriculares rígidas. Aplicações e plataformas que utilizam o pacote podem adaptar essas sugestões, reorganizar seus elementos ou construir percursos próprios.

## Organização

### Matriz de Referência do ENEM

A matriz fornece a estrutura curricular de referência, contemplando:

- Áreas do conhecimento;
- Competências;
- Habilidades;
- Relações entre competências e habilidades.

As quatro áreas são:

| Código | Área do conhecimento |
|---|---|
| LC | Linguagens, Códigos e suas Tecnologias |
| CH | Ciências Humanas e suas Tecnologias |
| CN | Ciências da Natureza e suas Tecnologias |
| MT | Matemática e suas Tecnologias |

### Trilhas de aprendizagem

As trilhas são sugestões de percursos que orientam o estudante na exploração das habilidades relacionadas às competências do ENEM.

Cada trilha apresenta:

- Identificador;
- Título;
- Área do conhecimento;
- Competências relacionadas;
- Habilidades contempladas;
- Módulos sugeridos.

### Módulos

Os módulos agrupam habilidades e sugerem uma forma de organizar o percurso de aprendizagem.

### Unidades

As unidades representam subdivisões dos módulos e oferecem uma estrutura inicial para organizar conteúdos de aprendizagem.

## Flexibilidade de utilização

As trilhas não determinam um único caminho de aprendizagem.

Uma aplicação pode:

- Apresentar as trilhas como sugestões de estudo;
- Utilizar os módulos como pontos de partida;
- Adaptar a organização das unidades;
- Criar percursos personalizados;
- Combinar habilidades de diferentes trilhas;
- Desenvolver estratégias próprias de aprendizagem.

O propósito é oferecer uma referência inicial consistente, preservando a liberdade pedagógica e a flexibilidade das aplicações consumidoras.

## Funcionalidades

O pacote disponibiliza:

- Schemas de validação com Zod;
- Tipos TypeScript;
- Dados da Matriz de Referência do ENEM;
- Sugestões estruturadas de trilhas, módulos e unidades;
- Funções de consulta;
- Proteção de imutabilidade dos dados em tempo de execução;
- Validações estruturais e semânticas.

## Dados disponíveis

A matriz contempla as quatro áreas do conhecimento do ENEM.

Atualmente, as sugestões de trilhas, módulos e unidades implementadas correspondem à área de Linguagens, Códigos e suas Tecnologias (LC).

São disponibilizados:

- 9 trilhas sugeridas;
- 30 módulos;
- 151 unidades.

As demais áreas poderão receber sugestões de percursos seguindo a mesma estrutura.

## Tecnologias

- TypeScript
- Zod

## Licença

GPL-2.0
