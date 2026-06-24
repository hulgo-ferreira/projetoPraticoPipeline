## Why

O projeto está em estado zero — sem código-fonte, sem estrutura de pastas, sem pipeline CI, sem testes configurados. É necessário estabelecer a base técnica sobre a qual todas as mudanças subsequentes serão construídas. Sem essa fundação, qualquer outra implementação será frágil e não testável.

## What Changes

- Inicializar projeto Next.js 14+ com App Router e TypeScript
- Configurar ESLint com regras estritas + Prettier
- Criar estrutura de diretórios padronizada (`src/app`, `src/components`, `src/lib`, `src/types`, `src/lib/db`, `src/lib/auth`)
- Configurar Playwright com suporte a Chromium
- Criar GitHub Actions workflow inicial: lint → typecheck → build
- Configurar `.env.example` com todas as variáveis necessárias
- Registrar `node_modules/`, `.next/`, `test-results/` no `.gitignore`

## Capabilities

### New Capabilities
- `project-scaffold`: Estrutura inicial do projeto Next.js + TypeScript + ferramentas de qualidade
- `ci-lint-build`: Pipeline CI minimalista que executa lint, typecheck e build

### Modified Capabilities

Nenhuma — não existem specs anteriores.

## Impact

- **Código**: Criação de todo o scaffold do zero. Nenhum código legado afetado.
- **Dependências**: next, react, typescript, eslint, prettier, @playwright/test
- **Sistemas**: GitHub Actions (CI), sistema de arquivos local

## Escopo Funcional

Inicialização do projeto Next.js 14+ com App Router e TypeScript, configuração de ferramentas de qualidade (ESLint, Prettier), estrutura de diretórios padronizada, configuração do Playwright para testes E2E, e pipeline CI inicial (lint → typecheck → build).

## Dependências

- Nenhuma — é a primeira mudança da sequência

## Riscos

- **Baixo**: Escolha da versão do Next.js pode exigir ajustes futuros
- **Baixo**: Configuração do ESLint pode gerar falso-positivos iniciais (ajustável nas mudanças seguintes)
- **Médio**: Se o `backend` no config.yaml mudar de "unknown" para algo diferente de Next.js API Routes, parte do scaffold precisará ser revisitada

## Execução de Linter Necessária

- `npm run lint` — ESLint em toda a base
- `npx tsc --noEmit` — Typecheck do TypeScript

## Testes Unitários Necessários

- Validar que o `next.config.js` (ou `next.config.ts`) carrega sem erros
- Validar que as configurações do ESLint não contêm regras conflitantes

## Testes de Integração Necessários

- `npm run build` completa sem erros
- Servidor de desenvolvimento (`npm run dev`) inicia e responde na porta 3000
- Playwright consegue abrir o navegador Chromium

## Testes E2E Necessários

- Página inicial (`/`) renderiza o boilerplate do Next.js
- Link de navegação (se houver) funciona
- Status code 200 para rota raiz
