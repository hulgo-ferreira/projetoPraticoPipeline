## Why

A aplicação requer autenticação de usuários para proteger dados e personalizar a experiência. O Clerk foi definido como serviço de auth no `config.yaml`, com chaves de API já configuradas no `.env`. Sem autenticação, não é possível associar projetos e tarefas a usuários específicos nem proteger rotas.

## What Changes

- Instalar e configurar `@clerk/nextjs`
- Envolver a aplicação com `<ClerkProvider>` no layout root
- Criar páginas de Sign In (`/sign-in`), Sign Up (`/sign-up`), e Callback
- Implementar middleware de proteção de rotas (`src/middleware.ts`)
- Criar utilitários server-side (`getCurrentUser`, `requireAuth`) e client-side (`useCurrentUser`)
- Sincronizar usuários do Clerk com a tabela `users` no Supabase (webhook ou trigger)
- Adicionar componente de avatar/nome do usuário no header

## Capabilities

### New Capabilities
- `user-auth`: Fluxo completo de autenticação (sign-up, sign-in, sign-out, session management)
- `auth-middleware`: Proteção de rotas via middleware Next.js com Clerk
- `user-sync`: Sincronização de identidade Clerk → Supabase (user_id como FK)

### Modified Capabilities

Nenhuma.

## Impact

- **Código**: Criação de `src/app/(auth)/`, `src/middleware.ts`, `src/lib/auth/`
- **Dependências**: @clerk/nextjs
- **Sistemas**: Clerk Dashboard (app configurado), Supabase (tabela `users`)
- **Quebra compatibilidade**: Rotas não autenticadas redirecionarão para /sign-in após esta mudança

## Escopo Funcional

Integração completa com Clerk: provider no layout, páginas de autenticação (sign-in, sign-up, callback), middleware de proteção de rotas, utilitários de auth para server e client, e sincronização dos usuários Clerk com a tabela `users` no Supabase.

## Dependências

- **Change: scaffold-foundation** — Next.js configurado com App Router
- **Change: database-layer** — Tabela `users` no Supabase para sincronização
- Aplicativo Clerk criado no dashboard (credenciais no `.env`)

## Riscos

- **Médio**: Dependência de serviço externo (Clerk) — indisponibilidade bloqueia login
- **Médio**: Sincronização Clerk → Supabase precisa ser robusta (webhook pode falhar)
- **Baixo**: Middleware de proteção pode acidentalmente expor rotas públicas se configurado incorretamente
- **Médio**: JWKS key precisa ser atualizada se o Clerk rotacionar chaves

## Execução de Linter Necessária

- `npm run lint`
- `npx tsc --noEmit`

## Testes Unitários Necessários

- Utilitário `getCurrentUser` retorna null quando não autenticado
- Utilitário `requireAuth` redireciona para /sign-in quando não autenticado
- Componente de avatar exibe iniciais quando não há imagem de perfil
- hook `useCurrentUser` retorna dados do usuário quando autenticado

## Testes de Integração Necessários

- Middleware redireciona requisições não autenticadas para /sign-in
- Middleware permite acesso a rotas públicas configuradas (/, /sign-in, /sign-up)
- Webhook de sincronização Clerk → Supabase cria/atualiza registro na tabela `users`
- Sessão persiste após refresh da página (cookie de session)

## Testes E2E Necessários

- Fluxo completo de sign-up: criar conta → redirecionar para dashboard
- Fluxo completo de sign-in: email + senha → acessar rota protegida
- Fluxo de sign-out: clicar em sign-out → redirecionar para /sign-in
- Tentativa de acesso a rota protegida sem auth → redirecionamento para /sign-in
- Informações do usuário (nome/email) visíveis no header após login
