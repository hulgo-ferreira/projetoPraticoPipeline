## Why

A aplicação precisa das páginas que os usuários efetivamente usarão para gerenciar seus projetos e tarefas. Sem as páginas de funcionalidade, a aplicação não entrega valor de negócio. Esta mudança conecta todos os layers anteriores (dados, auth, API, componentes) em uma experiência de usuário completa.

## What Changes

- **Página de Dashboard** (`/dashboard`): Lista de projetos do usuário com cards, busca/filtro, botão "Novo Projeto"
- **Página de Detalhe do Projeto** (`/projects/[id]`): Informações do projeto + lista de tarefas com filtro por status/prioridade
- **Página de Criação de Projeto** (`/projects/new`): Formulário com nome, descrição, cor
- **Página de Edição de Projeto** (`/projects/[id]/edit`): Formulário preenchido com dados existentes
- **Modal de Criação de Tarefa**: Formulário inline ou modal com título, descrição, prioridade, data de vencimento, responsável
- **Modal de Edição de Tarefa**: Mesmo formulário preenchido
- **Ações**: Completar tarefa (toggle status), excluir tarefa (com confirmação), reordenar (se aplicável)
- **Estado vazio**: Mensagem e call-to-action quando não há projetos/tarefas
- **Estado de erro**: Feedback amigável com opção de retry quando API falha

## Capabilities

### New Capabilities
- `project-pages`: Dashboard com CRUD completo de projetos
- `task-management`: Páginas e modais para CRUD de tarefas dentro de projetos
- `ui-form-validation`: Validação visual de formulários no frontend (com feedback Zod ou yup)

### Modified Capabilities

Nenhuma.

## Impact

- **Código**: Criação de `src/app/dashboard/`, `src/app/projects/`, `src/components/features/`
- **Dependências**: Nenhuma nova — reutiliza componentes da mudança anterior
- **Sistemas**: Consome API routes implementadas na mudança api-routes-crud

## Escopo Funcional

Implementação de todas as páginas de funcionalidade: dashboard com lista de projetos, detalhe do projeto com lista de tarefas, formulários de criação e edição para projetos e tarefas (modais), estados de loading/empty/error, busca e filtro, e fluxo completo de navegação entre páginas.

## Dependências

- **Change: ui-components-layout** — Design system, layout, nav, componentes de estado
- **Change: api-routes-crud** — API de Projects e Tasks

## Riscos

- **Médio**: Complexidade de estado (loading, empty, error, data) pode gerar inconsistências se não for padronizada
- **Médio**: Formulários sem validação adequada podem enviar dados inválidos para a API
- **Baixo**: Performance da lista de tarefas pode degradar com muitos itens (mitigável com paginação)
- **Médio**: Experiência mobile pode ser prejudicada se modais e formulários não forem responsivos

## Execução de Linter Necessária

- `npm run lint`
- `npx tsc --noEmit`

## Testes Unitários Necessários

- Componente `ProjectCard` renderiza nome, descrição truncada, contagem de tarefas
- Componente `TaskItem` exibe título, status, prioridade com cor correspondente
- Componente `ProjectForm` valida campos obrigatórios antes de submit
- Hook `useProjects` gerencia estados (loading, data, error)
- Hook `useTasks` filtra corretamente por status e prioridade
- Utilitário de formatação de data exibe datas no formato locale

## Testes de Integração Necessários

- `/dashboard` carrega lista de projetos do usuário autenticado
- `/projects/[id]` carrega detalhes do projeto e lista de tarefas
- Navegação: dashboard → projeto → voltar → dashboard mantém scroll position
- Criação de projeto via formulário → redirect para detalhe do projeto
- Criação de tarefa via modal → tarefa aparece na lista sem refresh
- Atualização de tarefa (status) → UI reflete mudança imediatamente
- Exclusão com confirmação → item desaparece da lista
- Estado vazio aparece quando não há projetos
- Estado de erro com retry funciona quando API falha
- Busca/filtro filtra projetos por nome

## Testes E2E Necessários

- Fluxo completo: sign-in → criar projeto → criar tarefa → editar tarefa → completar tarefa → excluir tarefa → excluir projeto
- Navegação: dashboard → projeto → editar projeto → salvar → voltar ao dashboard
- Filtro de tarefas por status na página de detalhe do projeto
- Criação de projeto com caracteres especiais e validação de campos
- Logout durante navegação → redirecionamento para /sign-in
- Responsividade: fluxo completo em viewport mobile (375px)
