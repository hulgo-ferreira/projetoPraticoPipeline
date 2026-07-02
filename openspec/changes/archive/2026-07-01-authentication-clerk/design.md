## Context

A aplicação Next.js 14 (App Router) gerencia projetos e tarefas com Supabase como banco de dados. O pacote `@clerk/nextjs` já está listado em `dependencies` e o `src/lib/api/auth.ts` já possui stubs (`getAuthUserId`, `requireAuth`) que importam do Clerk. As variáveis de ambiente para Clerk estão definidas em `.env.example` (`NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`, `CLERK_SECRET_KEY`, `CLERK_JWT_KEY`).

A autenticação precisa ser ativada para:
- Proteger rotas do dashboard, projetos e tarefas
- Associar projetos e tarefas ao `user_id` do Clerk (já modelado em `src/types/database.ts`)
- Exibir informações do usuário logado no header
- Sincronizar identidade Clerk com a tabela `users` no Supabase

## Goals / Non-Goals

**Goals:**
- Envolver a aplicação com `<ClerkProvider>` no layout raiz
- Criar `src/middleware.ts` para proteção de rotas
- Criar páginas de Sign In (`/sign-in`), Sign Up (`/sign-up`), e Callback
- Refatorar `src/lib/api/auth.ts` com utilitários server-side maduros (`getCurrentUser`, `requireAuth`)
- Criar hook client-side `useCurrentUser` e provider client
- Adicionar componente `UserHeader` com avatar/nome no topo da aplicação
- Configurar webhook Clerk → Supabase para sincronizar usuários

**Non-Goals:**
- Customização profunda dos componentes de UI do Clerk (além do tema shadcn se existente)
- Migração de dados de usuários existentes (sistema novo, sem usuários legacy)
- Autenticação multifator (MFA)
- RBAC/roles de usuário além do básico (autenticado vs não autenticado)

## Decisions

### 1. ClerkProvider no layout raiz (dentro de `<body>`)

ClerkProvider deve envolver toda a aplicação. Como o projeto não possui `components.json` (shadcn/ui), não aplicaremos tema shadcn — usaremos o tema padrão do Clerk.

**Alternativa considerada:** Criar um layout separado para rotas autenticadas. Rejeitado porque ClerkProvider precisa estar no topo para que hooks como `useAuth()` funcionem em qualquer página, e porque o middleware cuida da proteção por rota.

### 2. Middleware em `src/middleware.ts`

Usaremos `clerkMiddleware()` do `@clerk/nextjs/server`. A configuração de matcher seguirá o padrão recomendado, excluindo rotas estáticas e rotas públicas (`/`, `/sign-in`, `/sign-up`, `/sso-callback`).

**Alternativa considerada:** Proteção via layout ou via componente wrapper. Rejeitado porque middleware é a abordagem canônica do Clerk para Next.js, evita flash de conteúdo não autenticado, e não adiciona latência em rotas públicas.

### 3. Páginas de autenticação com componentes pré-construídos

Usaremos `<SignIn />` e `<SignUp />` do `@clerk/nextjs` na pasta `(auth)` para URLs limpas (`/sign-in`, `/sign-up`). ClerkProvider será duplicado no layout do grupo de rotas `(auth)` com `clerkLoading` para exibir loading state.

**Alternativa considerada:** Componentes customizados com `useSignIn`/`useSignUp`. Rejeitado porque os componentes prontos do Clerk cobrem os requisitos, têm acessibilidade nativa e reduzem código a ser mantido.

### 4. Sincronização Clerk → Supabase via Webhook

Configuraremos um endpoint `POST /api/v1/webhooks/clerk` que recebe eventos `user.created`, `user.updated` e `user.deleted` e sincroniza com a tabela `users` no Supabase. A verificação será feita com `Svix` (biblioteca oficial do Clerk para validação de webhooks).

**Alternativa considerada:** Sincronizar no momento da consulta (ex: `getCurrentUser` faz upsert). Rejeitado porque acoplaria lógica de banco ao fluxo de auth e adicionaria latência desnecessária em cada requisição. Webhook é mais limpo e escalável.

### 5. Utilitários server-side

`src/lib/api/auth.ts` será refatorado com:
- `currentUser()` ← `auth().userId` → busca no Clerk para obter dados completos
- `requireAuth()` ← redireciona para `/sign-in` se não autenticado (para uso em Server Components/RSC)
- Manter `requireAuth()` existente com `ApiError` para Route Handlers

### 6. Hook client-side `useCurrentUser`

Criado em `src/lib/auth/use-current-user.ts` usando `useUser()` do `@clerk/nextjs`. Retorna os dados do usuário Clerk e um booleano `isLoaded` para estados de loading.

## Risks / Trade-offs

- **[Médio] Webhook pode falhar**: Se o endpoint de webhook estiver fora do ar, o Clerk tentará reentregar por até 5 dias (retry exponencial). Implementar idempotência no handler e monitorar falhas.
- **[Baixo] Dependência externa**: Clerk outage impede login. Mitigação: páginas de erro amigáveis e monitoramento de status em status.clerk.com.
- **[Baixo] Chave JWT rotacionada**: Clerk pode rotacionar JWKS keys. Mitigação: a SDK lida automaticamente com o refresh do JWKS via `jwkCache`.
- **[Médio] Middleware pode expor rotas**: Se a config de matcher não cobrir todas as rotas protegidas, rotas da API podem ficar acessíveis. Mitigação: testar com Playwright o acesso a rotas protegidas sem session cookie.
- **[Baixo] Experiência em mobile**: Os componentes padrão do Clerk são responsivos, mas podem precisar de ajustes finos em viewports menores.
