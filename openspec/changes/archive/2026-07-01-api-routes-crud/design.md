## Context

O banco de dados (migrations, tipos, DAL, schemas Zod) está completo. O Clerk está configurado no ambiente mas não implementado no código. Esta mudança cria as rotas de API REST que o frontend consumirá, dependendo do `authentication-clerk` para obter o `userId` do usuário autenticado.

Stack: Next.js 14 App Router (Route Handlers) + Supabase (DAL) + Clerk (auth, a implementar) + Zod (validação).

## Goals / Non-Goals

**Goals:**
- Route Handlers para Projects: `GET /api/v1/projects`, `POST /api/v1/projects`, `GET /api/v1/projects/[id]`, `PUT /api/v1/projects/[id]`, `DELETE /api/v1/projects/[id]`
- Route Handlers para Tasks: `GET /api/v1/projects/[projectId]/tasks`, `POST /api/v1/projects/[projectId]/tasks`, `GET /api/v1/tasks/[id]`, `PUT /api/v1/tasks/[id]`, `DELETE /api/v1/tasks/[id]`
- Validação Zod em todos os endpoints de escrita
- Tratamento de erro consistente (RFC 7807 Problem Details)
- Autorização scoped ao usuário autenticado (userId do Clerk)
- Response format padronizado (`{ data, error }`)

**Non-Goals:**
- Clerk authentication implementation (escopo de `authentication-clerk`)
- UI ou páginas (escopo de `ui-feature-pages`)
- Paginação avançada (apenas ordenação básica por enquanto)
- Rate limiting
- HATEOAS ou links de navegação

## Decisions

### 1. Next.js Route Handlers (App Router)

Cada endpoint será um Route Handler exportado de `route.ts` dentro da estrutura de diretórios do App Router:
- `src/app/api/v1/projects/route.ts` — GET (list), POST (create)
- `src/app/api/v1/projects/[id]/route.ts` — GET, PUT, DELETE
- `src/app/api/v1/projects/[projectId]/tasks/route.ts` — GET (list by project), POST (create nested)
- `src/app/api/v1/tasks/[id]/route.ts` — GET, PUT, DELETE

**Alternativa considerada:** API Routes (`pages/api/`). Rejeitado porque o App Router é o padrão atual do Next.js e o projeto já segue App Router.

### 2. Auth wrapper para obter userId

As rotas precisam do `userId` para chamar a DAL. Como o Clerk não está implementado ainda, será criado um helper `src/lib/api/auth.ts` que:
- Extrai o `userId` do `auth()` do Clerk (assim que implementado)
- Retorna 401 se não autenticado
- Injeta o `userId` no handler

Enquanto o Clerk não é instalado, o helper lançará um erro claro informando a dependência. O contrato de tipos é definido agora para evitar retrabalho.

### 3. Response envelope padronizado

Todas as respostas seguirão o formato:
- Sucesso (GET/PUT individual): `{ data: Entity }`
- Lista (GET list): `{ data: Entity[] }`
- Criado (POST): `{ data: Entity }` com status 201 e `Location` header
- Sucesso sem corpo (DELETE): status 204
- Erro de validação (Zod): `{ error: { type: "validation_error", detail: string, errors: [{ field, message }] } }` com status 422
- Erro de autenticação: `{ error: { type: "auth_error", detail: string } }` com status 401
- Erro de autorização: `{ error: { type: "forbidden", detail: string } }` com status 403
- Não encontrado: `{ error: { type: "not_found", detail: string } }` com status 404

### 4. Validação com Zod isolada em helper

Cada Route Handler de escrita (POST, PUT) validará o body com o schema Zod correspondente antes de chamar a DAL. Um helper `validateBody(schema)` centralizará a lógica de parse e retorno de erro 422.

### 5. PUT com semântica de atualização parcial

`PUT /api/v1/projects/[id]` e `PUT /api/v1/tasks/[id]` tratarão o body como atualização parcial (PATCH semantics), usando `updateProjectSchema` / `updateTaskSchema` que têm todos os campos opcionais. Motivo: consistência com a DAL que já aceita UpdateInput com campos opcionais.

### 6. DAL com service role (server-side)

As rotas usarão o cliente Supabase service role (`src/lib/supabase/server.ts`) via DAL. A separação por `user_id` é feita na DAL, não via RLS, garantindo tenant isolation independente da configuração de RLS.

### 7. Tratamento de erro centralizado

Um helper `handleApiError(error)` em `src/lib/api/errors.ts` capturará exceções da DAL (Supabase), Zod validation errors, e outros erros inesperados, retornando respostas padronizadas com status code apropriado.

## Structure

```
src/app/api/v1/
├── projects/
│   ├── route.ts              # GET (list), POST (create)
│   └── [id]/
│       └── route.ts          # GET, PUT, DELETE
├── projects/
│   └── [projectId]/
│       └── tasks/
│           └── route.ts      # GET (list by project), POST (create nested)
└── tasks/
    └── [id]/
        └── route.ts          # GET, PUT, DELETE

src/lib/api/
├── auth.ts                   # getAuthUserId (wrapper para Clerk auth())
├── errors.ts                 # ApiError class, handleApiError, error responses
├── response.ts               # Response helpers (success, created, noContent)
└── validation.ts             # validateBody(schema) helper
```

## Risks / Trade-offs

- **[Dependência externa]** Clerk auth não implementado — as rotas não funcionarão sem `authentication-clerk`. → **Mitigação:** o helper `getAuthUserId` fornece um contrato claro; um stub pode ser usado para testes.
- **[Performance]** Service role bypassa RLS — todo o isolamento depende da DAL filtrar por `user_id`. → **Mitigação:** a DAL já filtra por `userId` em todas as queries; adicionar testes de integração que validam isolamento.
- **[Manutenção]** Response envelope duplica estrutura em cada handler. → **Mitigação:** helpers centralizados em `src/lib/api/` reduzem duplicação.
- **[Escopo]** 10 endpoints pode parecer muito, mas a maioria segue o mesmo padrão (DAL + Zod + auth). → **Mitigação:** tarefas divididas por entidade e reutilização de helpers.

## Open Questions

1. O `PATCH` semântico em `PUT` é aceitável ou devemos usar `PATCH` explicitamente? (Decisão: seguir PUT com partial update por simplicidade — o cliente pode mandar apenas campos que deseja alterar)
2. Precisamos de paginação no `GET /api/v1/projects` agora ou podemos adicionar depois? (Decisão: adicionar depois — escopo atual é CRUD básico)
3. A reordenação de tarefas (`reorder` da DAL) precisa de um endpoint específico? (Decisão: incluir `PATCH /api/v1/projects/[projectId]/tasks/reorder`)
