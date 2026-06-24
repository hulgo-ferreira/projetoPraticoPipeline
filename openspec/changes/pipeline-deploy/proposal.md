## Why

O pipeline de CI/CD e o deploy automatizado são o coração da disciplina. Todo o trabalho anterior precisa ser validado continuamente e entregue aos usuários. Sem esta mudança, o projeto é apenas código local — não há garantia de qualidade automatizada nem entrega. O `config.yaml` já define os quality gates e o target de deploy (Vercel) com token configurado no `.env`.

## What Changes

- Criar GitHub Actions workflow completo: lint → typecheck → unit tests → build → integration tests → e2e tests → deploy
- Configurar deploy para Vercel (preview em PR, produção em push para main)
- Adicionar quality gates com limites de coverage (80%+ branches, 70%+ lines)
- Configurar Dependabot para atualizações automáticas de dependências (npm, weekly)
- Adicionar script de security audit ao pipeline (npm audit)
- Configurar GitHub branch protection rules (PR required, 1 approval, status checks must pass)
- Criar `.github/workflows/ci.yml` e `.github/workflows/deploy.yml`
- Adicionar configuração do Vercel (`vercel.json`) e preview deployments
- Configurar análise estática de segurança (CodeQL ou similar)

## Capabilities

### New Capabilities
- `ci-pipeline`: Pipeline completo de CI com múltiplos stages paralelos e sequenciais
- `cd-deploy`: Deploy automatizado para Vercel com preview environments
- `quality-gates`: Verificações de qualidade com thresholds de cobertura e segurança
- `dependency-management`: Dependabot configurado para manutenção automática de dependências

### Modified Capabilities

Nenhuma.

## Impact

- **Código**: Criação de `.github/workflows/`, `vercel.json`, configurações de segurança
- **Dependências**: act (para validação local de workflows), @vercel/cli (opcional)
- **Sistemas**: GitHub Actions, Vercel, GitHub Branch Protection, Dependabot
- **Quebra compatibilidade**: A partir desta mudança, todos os PRs precisam passar pelo pipeline para merge

## Escopo Funcional

Pipeline completo de CI/CD com GitHub Actions: execução em paralelo de lint e typecheck, testes unitários com cobertura, build, testes de integração, testes E2E com Playwright, deploy para Vercel (preview para PRs, produção para main), quality gates configurados, Dependabot para dependências, e regras de proteção de branch.

## Dependências

- **Change: scaffold-foundation** — CI inicial (lint + typecheck + build)
- **Change: api-routes-crud** — Testes de integração de API
- **Change: ui-feature-pages** — Testes E2E
- Projeto Vercel configurado e vinculado ao repositório GitHub

## Riscos

- **Médio**: Tempo de execução do pipeline pode exceder limites do GitHub Actions (free tier: 6h/mês)
- **Médio**: Testes E2E no CI podem ser flaky (timing, rede, dependências externas Clerk/Supabase)
- **Baixo**: Deploy pode falhar se variáveis de ambiente não estiverem configuradas no Vercel
- **Médio**: CodeQL pode gerar falsos positivos que precisam de triagem manual

## Execução de Linter Necessária

- `npm run lint`
- `npx tsc --noEmit`
- `npm run build`
- `npx playwright test` (E2E)

## Testes Unitários Necessários

- Workflow YAML é sintaticamente válido (validar com `act` ou parser)
- Script de coverage thresholds funciona com valores abaixo/do limite
- Scripts de segurança (`npm audit`) retornam código de saída esperado

## Testes de Integração Necessários

- Pipeline executa localmente com `act` (simulação de evento push)
- Stage de deploy falha se build não passa (encadeamento correto)
- Stage de E2E só executa após build e testes unitários passarem

## Testes E2E Necessários

- **Smoke test em preview**: Deploy do preview Vercel carrega página inicial
- **Smoke test em produção**: Deploy de produção carrega e responde 200
- Fluxo completo via preview: auth → CRUD (mesmo fluxo do change ui-feature-pages, mas contra URL de preview)
- Teste de health check: `/api/v1/health` (se existir) retorna 200 no preview
