# TODO — Ideias de como ocorrerá a integração do pacote ao Wikistudy 

## 1. Quickstarts e versionamento

- [ ] Implementar versionamento dos quickstarts.
- [ ] Definir identificadores estáveis para trilhas, módulos e unidades.
- [ ] Registrar a versão de origem de cada quickstart.
- [ ] Garantir que os quickstarts originais permaneçam imutáveis.

## 2. Geração de JSON

- [ ] Implementar geração de JSON independente a partir de um quickstart.
- [ ] Permitir personalização completa das estruturas geradas.
- [ ] Permitir adicionar, editar, excluir e reorganizar trilhas, módulos e unidades.
- [ ] Preservar a identificação do quickstart de origem.

## 3. Persistência no Neon PostgreSQL

- [ ] Criar estrutura de persistência das trilhas personalizadas.
- [ ] Armazenar o snapshot original (`base_snapshot` — JSONB).
- [ ] Armazenar a versão personalizada (`customized_trail` — JSONB).
- [ ] Registrar o estudante, a trilha de origem e a versão utilizada.
- [ ] Implementar operações de criação, leitura, atualização e exclusão.
- [ ] Garantir isolamento dos dados de cada estudante.

## 4. Atualização dos quickstarts

- [ ] Detectar novas versões dos quickstarts.
- [ ] Comparar a versão original, a personalizada e a nova versão.
- [ ] Implementar atualização por comparação de três vias (*three-way merge*).
- [ ] Preservar as alterações realizadas pelo estudante.
- [ ] Incorporar novidades do quickstart sem sobrescrever personalizações.
- [ ] Identificar conflitos entre alterações do estudante e do pacote.
- [ ] Permitir resolução de conflitos.
- [ ] Atualizar o snapshot original após a incorporação da nova versão.

## 5. Integração com o WikiStudy

- [ ] Apresentar atualizações disponíveis para as trilhas personalizadas.
- [ ] Permitir visualizar diferenças entre versões.
- [ ] Permitir aceitar ou rejeitar atualizações.
- [ ] Apresentar conflitos para resolução pelo estudante.

## Princípio arquitetural

A atualização dos quickstarts nunca deverá sobrescrever automaticamente as personalizações ou provocar perda de dados do estudante.

---

**Status:** planejamento futuro. Funcionalidades ainda não implementadas.
