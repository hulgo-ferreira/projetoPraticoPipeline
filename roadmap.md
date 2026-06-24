# Roadmap — Projeto Prático CI/CD & Testes Automatizados

## Visão Geral

Implementação incremental de um sistema de gerenciamento de tarefas full-stack (Next.js + Supabase + Clerk) com pipeline CI/CD completo e testes automatizados em 3 níveis.

```
Fase 1: Fundação (Semanas 1-2)
├── #1 scaffold-foundation     [Small]
├── #2 database-layer          [Medium]

Fase 2: Camadas Funcionais (Semanas 3-5)
├── #3 authentication-clerk    [Medium]
├── #4 api-routes-crud         [Medium]

Fase 3: Interface & Entrega (Semanas 6-8)
├── #5 ui-components-layout    [Medium]
├── #6 ui-feature-pages        [Medium]
├── #7 pipeline-deploy         [Medium]
```

## Sequência de Mudanças

| # | Change | Tamanho | Depende de | Testes | Risco |
|---|--------|---------|------------|--------|-------|
| 1 | **scaffold-foundation** | Small | — | Unit + Integ + E2E | Baixo |
| 2 | **database-layer** | Medium | #1 | Unit + Integ | Baixo |
| 3 | **authentication-clerk** | Medium | #1, #2 | Unit + Integ + E2E | Médio |
| 4 | **api-routes-crud** | Medium | #2, #3 | Unit + Integ | Médio |
| 5 | **ui-components-layout** | Medium | #1, #3 | Unit + Integ | Baixo |
| 6 | **ui-feature-pages** | Medium | #4, #5 | Unit + Integ + E2E | Médio |
| 7 | **pipeline-deploy** | Medium | #1-6 | Unit + Integ + E2E | Médio |

## Dependências entre Mudanças

```
scaffold-foundation
│
├── database-layer
│   └── authentication-clerk ──┐
│                              ├── api-routes-crud
│                              │       │
│                              │       └── ui-feature-pages
│                              │               │
│                              └── ui-components-layout
│                                      │
│                                      └── pipeline-deploy
└──────────────────────────────────────────────────────────┘
```

## Stack Tecnológica

| Camada | Tecnologia | Status |
|--------|-----------|--------|
| Frontend | Next.js 14+ (App Router) | ⬜ Configurar em #1 |
| Linguagem | TypeScript | ⬜ Configurar em #1 |
| Estilização | Tailwind CSS | ⬜ Configurar em #5 |
| Banco | Supabase (PostgreSQL 16) | ⬜ Configurar em #2 |
| Autenticação | Clerk | ⬜ Configurar em #3 |
| Testes E2E | Playwright (Chromium) | ⬜ Configurar em #1 |
| CI/CD | GitHub Actions | ⬜ Configurar em #1/#7 |
| Deploy | Vercel | ⬜ Configurar em #7 |

## Resumo de Testes por Mudança

| Change | Unit | Integração | E2E |
|--------|------|-----------|-----|
| #1 scaffold-foundation | Config files, dev server | Build, server start | Home page loads |
| #2 database-layer | Zod schemas, DAL mocks | Migrations, CRUD contra DB real | — |
| #3 authentication-clerk | Auth utils, components | Middleware, webhook sync | Sign-up, sign-in, sign-out, protected routes |
| #4 api-routes-crud | Validation, error format, authz | Todos endpoints (201, 200, 404, 403, 401, 422) | — |
| #5 ui-components-layout | Cada componente isolado | Responsividade, tema, modal, toast | — |
| #6 ui-feature-pages | Cards, forms, hooks, filters | Navegação, CRUD via páginas | Fluxo completo CRUD |
| #7 pipeline-deploy | Workflow YAML, coverage scripts | act simulation, stage chaining | Smoke tests preview/produção |

## Critérios de Qualidade (Definition of Done)

Para cada mudança:
- [ ] `npm run lint` — zero erros
- [ ] `npx tsc --noEmit` — zero erros
- [ ] `npm run build` — completo sem falhas
- [ ] Testes unitários: cobertura ≥ 70% (linhas) nas novas funções
- [ ] Testes de integração: todos os cenários de borda cobertos
- [ ] Testes E2E (quando aplicável): `npx playwright test` — zero falhas
- [ ] Proposta (`proposal.md`) arquivada com `openspec archive`

## Artefatos

Cada mudança produz os seguintes artefatos em `openspec/changes/<change-name>/`:

```
proposal.md      → Por que, o que, escopo, riscos, testes
design.md        → Como (decisões técnicas) — gerado na implementação
specs/           → Especificações detalhadas — gerado na implementação
tasks.md         → Tarefas de implementação — gerado na implementação
```

## Observações

1. **Stitch**: Os protótipos de UI do projeto "PUC - Hulgo" não puderam ser acessados (incompatibilidade de auth). Recomenda-se resolver o acesso antes de implementar #5 e #6 para validar o design.
2. **Domínio**: Adotou-se "Sistema de Gerenciamento de Tarefas" como domínio padrão. Se o PRD definir outro domínio, as mudanças #2, #4 e #6 precisarão de ajustes.
3. **Backend**: O `config.yaml` marca `backend: unknown`. Assumiu-se Next.js Route Handlers. Se backend separado for definido, as mudanças #4 e #7 precisarão ser revisadas.
4. **Paralelismo**: #2 e #3 podem ser implementadas em paralelo (dependem apenas de #1). #5 também pode começar após #3.
