## Why

A aplicação precisa de uma API para que o frontend possa criar, ler, atualizar e deletar projetos e tarefas. Sem as rotas de API, não há como conectar a camada de dados à interface do usuário. As Next.js Route Handlers oferecem uma maneira nativa e tipada de expor endpoints REST.

## What Changes

- Implementar Route Handlers para Projects (CRUD completo): `GET /api/v1/projects`, `POST /api/v1/projects`, `GET /api/v1/projects/[id]`, `PUT /api/v1/projects/[id]`, `DELETE /api/v1/projects/[id]`
- Implementar Route Handlers para Tasks (CRUD completo aninhado a projects): `GET /api/v1/projects/[projectId]/tasks`, `POST /api/v1/projects/[projectId]/tasks`, `GET /api/v1/tasks/[id]`, `PUT /api/v1/tasks/[id]`, `DELETE /api/v1/tasks/[id]`
- Adicionar validação de entrada com Zod em todos os endpoints
- Implementar tratamento de erros consistente (status codes, mensagens, formato de resposta)
- Adicionar verificação de autorização (usuário só acessa seus próprios recursos)
- Documentar os endpoints com exemplos de requisição/resposta

## Capabilities

### New Capabilities
- `projects-api`: CRUD completo para a entidade Project via REST
- `tasks-api`: CRUD completo para a entidade Task, aninhada a Project
- `api-error-handling`: Formato de resposta de erro consistente (RFC 7807 Problem Details)
- `api-authorization`: Middleware de autorização que verifica ownership do recurso

### Modified Capabilities

Nenhuma.

## Impact

- **Código**: Criação de `src/app/api/v1/projects/`, `src/app/api/v1/tasks/`, `src/lib/api/`
- **Dependências**: Zod (já adicionado na mudança database-layer)
- **Sistemas**: API exposta em `/api/v1/*`

## Escopo Funcional

Implementação de todas as rotas de API REST para operações CRUD de Projects e Tasks, incluindo validação de entrada com Zod, tratamento de erros padronizado, autorização baseada em ownership do recurso (usuário só acessa seus próprios dados), e formato de resposta consistente.

## Dependências

- **Change: database-layer** — DAL, tipos, schemas Zod
- **Change: authentication-clerk** — Proteção de rotas, `getCurrentUser`, `requireAuth`

## Riscos

- **Médio**: Endpoints aninhados (tasks dentro de projects) podem ter performance degradada sem índices adequados
- **Baixo**: Validação Zod pode ser muito restritiva ou muito permissiva — requer ajuste fino
- **Médio**: Autorização pode ter falha se o middleware não verificar ownership em todos os endpoints
- **Baixo**: Formato de erros inconsistente entre endpoints se não houver padronização rigorosa

## Execução de Linter Necessária

- `npm run lint`
- `npx tsc --noEmit`

## Testes Unitários Necessários

- Schemas Zod de criação/atualização validam campos obrigatórios, tipos, limites
- Utilitário de formatação de erro produz resposta RFC 7807 válida
- Função de autorização permite/rejeita acesso baseado em ownership
- Parsers de query params (pagination, filters) funcionam corretamente

## Testes de Integração Necessários

- `POST /api/v1/projects` cria projeto e retorna 201 com location header
- `GET /api/v1/projects` retorna lista paginada de projetos do usuário autenticado
- `GET /api/v1/projects/[id]` retorna 404 para projeto inexistente
- `PUT /api/v1/projects/[id]` atualiza apenas campos fornecidos (PATCH semantics)
- `DELETE /api/v1/projects/[id]` remove projeto e tarefas associadas (cascade)
- `POST /api/v1/projects/[projectId]/tasks` cria tarefa vinculada ao projeto
- `GET /api/v1/projects/[projectId]/tasks` retorna tarefas de um projeto específico
- Tentativa de acesso a recurso de outro usuário retorna 403
- Requisição sem token de autenticação retorna 401
- Validação rejeita payload malformado com 422 e detalhes do erro

## Testes E2E Necessários

- N/A (API não tem interface de usuário — testada via integração com Playwright API requests)
