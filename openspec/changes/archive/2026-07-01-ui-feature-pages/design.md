## Context

O projeto está em estágio inicial. O **database-layer** (migrations, tipos, DAL, validação Zod) está completo, mas Next.js, React, Clerk, API Routes e UI Components ainda não foram implementados. Esta mudança (`ui-feature-pages`) depende das mudanças `scaffold-foundation`, `authentication-clerk`, `api-routes-crud` e `ui-components-layout` para ser implementada.

Stack planejada: Next.js App Router + Tailwind CSS + Clerk (auth) + Supabase (DB) + Zod (validação).

## Goals / Non-Goals

**Goals:**
- Dashboard (`/dashboard`) com lista de projetos, busca/filtro e botão "Novo Projeto"
- Página de detalhe do projeto (`/projects/[id]`) com lista de tarefas, filtro por status/prioridade
- Formulários de criação/edição de projeto (`/projects/new`, `/projects/[id]/edit`)
- Modais de criação/edição de tarefa integrados na página de detalhe
- Ações: completar tarefa (toggle), excluir (com confirmação), reordenar
- Estados: loading, empty, error em todas as páginas
- Navegação fluida entre dashboard e páginas de projeto

**Non-Goals:**
- Paginação de projetos/tarefas (adiar para versão futura)
- Drag-and-drop de tarefas (reordenar via botões/subir-descer)
- Notificações em tempo real
- Modo escuro (será tratado no design system)
- Testes E2E (serão tratados em mudança separada)

## Decisions

### 1. Server Components como padrão, Client Components only when needed

Optar por Server Components do Next.js App Router como padrão para fetching de dados. Apenas modais, formulários e botões de ação serão Client Components. Motivo: menos JavaScript no bundle, carregamento mais rápido, SSR gratuito.

**Alternativa considerada:** tudo Client Component com SWR. Rejeitada porque duplicaria lógica de fetching e aumentaria o bundle.

### 2. Data fetching via Server Components + API Routes

Páginas farão fetch diretamente das API Routes (`/api/v1/projects`, `/api/v1/tasks`) via `fetch()` em Server Components. Client Components usarão `fetch()` do browser para as mesmas rotas.

**Alternativa considerada:** Server Actions para mutations. Rejeitada porque as API Routes já serão implementadas (`api-routes-crud`) e manter um único padrão de comunicação reduz complexidade.

### 3. Modais controlados por URL search params

Modais de criação/edição de tarefa serão controlados por search params na URL (`?createTask=true`, `?editTask=<id>`). Isso permite deep linking, mantém o estado ao recarregar e facilita testes.

**Alternativa considerada:** estado React puro (useState). Rejeitada porque perde estado no refresh e não permite compartilhamento de URL.

### 4. Formulários com estado controlado + validação Zod client-side

Formulários usarão estado controlado (React state + onChange) com validação no submit usando os schemas Zod existentes em `src/lib/validation/`. Erros serão exibidos por campo.

**Alternativa considerada:** React Hook Form + Zod resolver. Rejeitada para manter dependências mínimas — estado controlado simples é suficiente para formulários pequenos.

### 5. Componentes de UI do design system (ui-components-layout)

As páginas consumirão componentes do design system definido em `ui-components-layout`: Button, Input, Card, Modal, Toast, Spinner, EmptyState, ErrorState. Esta mudança **não cria** novos componentes primitivos — apenas páginas e componentes de feature que compõem os primitivos.

### 6. Estado de loading via Suspense boundaries

Cada seção da página (lista de projetos, lista de tarefas) será encapsulada em um `Suspense` boundary com fallback (skeleton/spinner). Isso evita loading spinners na página inteira.

## Risks / Trade-offs

- **[Dependência externa]** As mudanças `scaffold-foundation`, `authentication-clerk`, `api-routes-crud` e `ui-components-layout` precisam ser concluídas antes desta. → **Mitigação:** definir contratos de API e props dos componentes neste design para permitir desenvolvimento paralelo.
- **[Escopo grande]** 4 páginas + 2 modais + múltiplos estados pode ser complexo de implementar de uma vez. → **Mitigação:** dividir em tarefas pequenas e incrementais no tasks.md.
- **[UX]** Modais que abrem por search params podem causar flash se não forem hidratados corretamente. → **Mitigação:** usar `useSearchParams` com suspense boundary e estado de carregamento.
- **[Validação duplicada]** Zod validation existe no backend (database-layer) e será repetida no frontend. → **Mitigação:** reimportar os schemas de `src/lib/validation/` para uso client-side — eles já são isomórficos.

## Component Tree (Planned)

```
RootLayout (app/layout.tsx)
├── AuthProvider (Clerk)
├── Navbar
└── <child route>

DashboardPage (app/dashboard/page.tsx) — Server Component
├── SearchBar — Client Component (filter input)
├── ProjectGrid
│   ├── ProjectCard[] — Server Component
│   │   └── (title, description, taskCount, color)
│   └── EmptyState (when no projects)

ProjectDetailPage (app/projects/[id]/page.tsx) — Server Component
├── ProjectHeader (title, description, color, edit button)
├── TaskFilters (status + priority dropdowns) — Client Component
├── TaskList
│   ├── TaskItem[] (title, status, priority, due date, actions)
│   └── EmptyState (when no tasks)
├── CreateTaskModal — Client Component (via search param)
├── EditTaskModal — Client Component (via search param)
└── DeleteConfirmDialog — Client Component

CreateProjectPage (app/projects/new/page.tsx) — Client Component (form)
└── ProjectForm (title, description, color inputs + validation)

EditProjectPage (app/projects/[id]/edit/page.tsx) — Client Component (form)
└── ProjectForm (pre-filled + validation)
```

## Open Questions

1. As API Routes serão RESTful ou RPC-style? (definido em `api-routes-crud`, mas afeta como as páginas chamam a API)
2. O componente `Navbar` deve mostrar o usuário logado (Clerk UserButton)? (provavelmente sim, mas depende de `ui-components-layout`)
3. A busca de projetos deve ser client-side ou server-side? (proposal sugere server-side com debounce, mas precisa de confirmação)
4. O design system terá um `Skeleton` component para loading states?
