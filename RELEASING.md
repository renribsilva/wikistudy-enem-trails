# Processo de Release — WikiStudy ENEM Trails

Este documento define o procedimento oficial para versionar, validar e publicar novas versões do **WikiStudy ENEM Trails**.

O pacote reúne a Matriz de Referência do ENEM e sugestões de trilhas de aprendizagem destinadas a orientar o desenvolvimento de competências e habilidades.

A distribuição é realizada diretamente pelo GitHub, utilizando tags Git como referências imutáveis de cada versão. **Não utilizar `npm publish`.**

O pacote é desenvolvido para ser integrado ao WikiStudy e, futuramente, poderá servir como origem para quickstarts personalizados pelos estudantes.

## Regras fundamentais

1. Cada versão deve possuir uma tag Git exclusiva.
2. Uma tag publicada nunca deve ser sobrescrita, movida ou reutilizada.
3. A tag deve apontar exatamente para o commit que contém a versão correspondente no `package.json`.
4. O `package.json` e o `package-lock.json` devem apresentar a mesma versão.
5. Nenhuma release pode ser publicada sem passar pelas verificações deste documento.
6. O commit de release deve estar publicado na branch `main` antes da criação da tag.
7. Nunca utilizar `--force` para publicar tags.
8. Cada versão publicada deve preservar integralmente o conteúdo correspondente do pacote.
9. Os identificadores de trilhas, módulos e unidades devem permanecer estáveis entre versões, salvo alterações deliberadas e documentadas.
10. Uma nova versão não deve modificar retroativamente o conteúdo de versões anteriores.

---

## 1. Preparar o repositório

Entre no repositório:

```bash
cd ~/Área\ de\ trabalho/DEV/NEXT/wikistudy-enem-trails
```

Confirme que está na branch correta:

```bash
git branch --show-current
```

Resultado esperado:

```text
main
```

Confira o estado do repositório:

```bash
git status
```

O working tree deve estar limpo.

Atualize as referências remotas:

```bash
git fetch origin --tags
```

Confirme que sua branch está sincronizada:

```bash
git status -sb
```

Não prossiga se houver alterações locais, commits pendentes de envio ou divergências com `origin/main`.

---

## 2. Definir a nova versão

Escolha a próxima versão seguindo o versionamento semântico (SemVer):

- **MAJOR:** alterações incompatíveis na estrutura pública, nos contratos ou nos identificadores.
- **MINOR:** inclusão de trilhas, módulos, unidades, conteúdos ou funcionalidades compatíveis.
- **PATCH:** correções de conteúdo, metadados, validações ou documentação que não alterem a compatibilidade.

Exemplo:

```text
1.0.0 → 1.1.0
```

A versão `1.0.0` representa a primeira versão oficial do pacote completo, não a implementação isolada de uma unidade temática.

O desenvolvimento pode ocorrer gradualmente, mas a primeira release estável deve representar o conjunto de conteúdos definido como escopo do produto.

Antes de qualquer alteração, verifique se a versão já foi utilizada.

Substitua `X.Y.Z` pela versão pretendida:

```bash
git tag -l "vX.Y.Z"
```

Verifique também se já existe no GitHub:

```bash
git ls-remote --tags origin "refs/tags/vX.Y.Z*"
```

**Se qualquer um desses comandos retornar uma tag, interrompa o processo.**

Uma versão publicada não pode ser reutilizada.

---

## 3. Atualizar os arquivos de versão

Atualize o `package.json`:

```bash
npm pkg set version=X.Y.Z
```

Atualize o `package-lock.json`:

```bash
npm install --package-lock-only --ignore-scripts
```

Confira a versão dos dois arquivos:

```bash
node -p "require('./package.json').version"
node -p "require('./package-lock.json').version"
```

Ambos devem retornar exatamente:

```text
X.Y.Z
```

Confirme que o pacote e o lockfile estão sincronizados.

---

## 4. Validar o projeto

O projeto disponibiliza três comandos principais de verificação:

```bash
npm run build
npm run validate
npm test
```

### Build

```bash
npm run build
```

Executa a compilação TypeScript.

### Validação

```bash
npm run validate
```

Executa o build e as validações dos dados gerados.

### Testes

```bash
npm test
```

Executa o build e a suíte de testes automatizados.

Todos os comandos devem terminar com sucesso.

Confira também:

- A estrutura pública do pacote está correta.
- Os identificadores das trilhas, módulos e unidades são estáveis.
- As relações entre unidades e pré-requisitos estão consistentes.
- As competências e habilidades estão corretamente associadas.
- Os conteúdos e metadados estão atualizados.
- A documentação está atualizada.
- Não existem arquivos temporários ou desnecessários.
- O build corresponde ao conteúdo que será publicado.

Se alguma verificação falhar, interrompa a publicação.

---

## 5. Criar o commit de release

Confira as alterações:

```bash
git diff
git status
```

Adicione os arquivos de versão e os demais arquivos que fazem parte da release.

Exemplo:

```bash
git add package.json package-lock.json
```

Inclua também os arquivos de conteúdo e documentação que tenham sido modificados.

Crie o commit:

```bash
git commit -m "chore: release X.Y.Z"
```

Confira o commit:

```bash
git log -1 --oneline
```

Confira novamente o estado:

```bash
git status
```

O working tree deve estar limpo.

---

## 6. Publicar o commit na branch main

Envie o commit:

```bash
git push origin main
```

Confirme que o commit local e o remoto são idênticos:

```bash
git rev-parse HEAD
git rev-parse origin/main
```

Os dois comandos devem retornar exatamente o mesmo hash.

Se forem diferentes, interrompa o processo.

---

## 7. Criar a tag da release

Antes de criar a tag, confirme novamente que ela não existe:

```bash
git tag -l "vX.Y.Z"
git ls-remote --tags origin "refs/tags/vX.Y.Z*"
```

Ambos devem retornar vazio.

Crie uma tag anotada:

```bash
git tag -a vX.Y.Z -m "Release X.Y.Z"
```

Não utilize `git tag -f`.

### Validar a tag local

Confira para qual commit ela aponta:

```bash
git rev-parse "vX.Y.Z^{commit}"
```

Confira o commit atual:

```bash
git rev-parse HEAD
```

Os dois hashes devem ser idênticos.

Confira a versão contida na tag:

```bash
git show "vX.Y.Z:package.json" | grep '"version"'
```

O resultado deve apresentar:

```json
"version": "X.Y.Z"
```

Se qualquer verificação falhar, não publique a tag.

---

## 8. Publicar a tag no GitHub

Envie a tag:

```bash
git push origin vX.Y.Z
```

**Não utilizar `--force`.**

Se o GitHub informar que a tag já existe, interrompa o processo e investigue. Não tente sobrescrevê-la.

### Validar a publicação remota

Execute:

```bash
git ls-remote --tags origin "vX.Y.Z*"
```

Uma tag anotada apresenta duas referências:

```text
HASH_DA_TAG       refs/tags/vX.Y.Z
HASH_DO_COMMIT    refs/tags/vX.Y.Z^{}
```

O segundo hash representa o commit real.

Confirme que ele é idêntico ao resultado de:

```bash
git rev-parse HEAD
```

Essa verificação é obrigatória.

---

## 9. Criar o GitHub Release

No GitHub:

1. Acesse `renribsilva/wikistudy-enem-trails`.
2. Entre em Releases.
3. Clique em Draft a new release.
4. Selecione a tag `vX.Y.Z` já publicada.
5. Informe o título `WikiStudy ENEM Trails vX.Y.Z`.
6. Escreva as notas da versão.
7. Publique o release.

As notas devem destacar, conforme aplicável:

- Novas trilhas ou unidades temáticas.
- Novos módulos e conteúdos.
- Alterações na estrutura dos dados.
- Correções de conteúdo.
- Alterações nos identificadores ou contratos públicos.
- Mudanças que possam afetar projetos consumidores.

Não crie uma nova tag pela interface do GitHub. Utilize a tag que já foi validada e enviada pelo Git.

---

## 10. Atualizar projetos consumidores

O WikiStudy pode instalar o pacote diretamente a partir do GitHub.

No projeto consumidor, atualize a dependência:

```bash
npm install "git+https://github.com/renribsilva/wikistudy-enem-trails.git#vX.Y.Z"
```

A instalação deve utilizar uma tag específica, nunca uma referência móvel como `main`.

Confira a instalação:

```bash
npm ls wikistudy-enem-trails
```

Confira também a entrada correspondente no `package-lock.json`:

```bash
grep -A 8 '"node_modules/wikistudy-enem-trails"' package-lock.json
```

O campo `resolved` deve apontar para o repositório e para o commit correspondente à tag publicada.

### Rastreabilidade

O projeto consumidor deve preservar a referência exata da versão utilizada.

Não atualizar automaticamente uma dependência instalada para uma nova versão do pacote sem uma decisão explícita de atualização.

---

## 11. Imutabilidade e evolução dos quickstarts

O versionamento do pacote deve permitir identificar a origem exata de qualquer trilha disponibilizada pelo WikiStudy.

Para isso:

- Cada quickstart deve possuir um identificador estável.
- Trilhas, módulos e unidades devem possuir identificadores estáveis.
- Cada versão publicada deve preservar seu conteúdo original.
- O WikiStudy deve conseguir identificar a versão do pacote utilizada como origem.
- Uma versão publicada não deve ser modificada para incorporar alterações posteriores.

No futuro, esses princípios deverão sustentar o mecanismo de personalização e atualização das trilhas.

O estudante poderá modificar sua própria cópia de uma trilha sem alterar o quickstart original.

A atualização de uma trilha personalizada deverá considerar a versão original, as personalizações realizadas pelo estudante e a nova versão do pacote.

**Nenhuma atualização poderá sobrescrever automaticamente as personalizações ou provocar perda de dados do estudante.**

Os mecanismos de geração de JSON, persistência e comparação de versões serão implementados conforme o planejamento arquitetural do projeto.

---

## 12. Checklist obrigatório de publicação

Antes de considerar uma release concluída:

- [ ] Branch `main` atualizada.
- [ ] Working tree limpo.
- [ ] Nova versão ainda não utilizada.
- [ ] `package.json` atualizado.
- [ ] `package-lock.json` sincronizado.
- [ ] Build aprovado.
- [ ] Validação dos dados aprovada.
- [ ] Testes aprovados.
- [ ] Conteúdos e identificadores revisados.
- [ ] Documentação atualizada.
- [ ] Commit de release criado.
- [ ] Commit enviado para `origin/main`.
- [ ] Commit local e remoto idênticos.
- [ ] Tag anotada criada.
- [ ] Tag aponta para o commit correto.
- [ ] `package.json` dentro da tag apresenta a versão correta.
- [ ] Tag enviada sem `--force`.
- [ ] Commit remoto da tag conferido.
- [ ] GitHub Release publicado.
- [ ] Instalação validada em pelo menos um projeto consumidor.
- [ ] Referência da versão instalada conferida no lockfile.

---

## 13. Procedimento para corrigir uma release

Se uma versão já tiver sido publicada com conteúdo ou código incorreto:

**Não sobrescreva a tag existente.**

Exemplo:

```text
1.0.0 → publicada incorretamente
```

Corrija o conteúdo e publique uma nova versão, respeitando o SemVer.

Exemplo:

```text
1.0.0 → versão original
1.0.1 → versão corrigida
```

Atualize os projetos consumidores para a nova versão.

A tag antiga deve permanecer intacta para preservar a rastreabilidade das trilhas, das instalações e dos dados derivados das versões anteriores.

---

## 14. Princípio final

O GitHub é a fonte oficial das versões publicadas do WikiStudy ENEM Trails.

Cada tag representa uma versão imutável do pacote e deve permitir recuperar exatamente o conteúdo que foi utilizado por um projeto consumidor.

O versionamento não é apenas um mecanismo de distribuição: é também a base para a rastreabilidade, a preservação dos quickstarts originais e a futura atualização segura das trilhas personalizadas.
