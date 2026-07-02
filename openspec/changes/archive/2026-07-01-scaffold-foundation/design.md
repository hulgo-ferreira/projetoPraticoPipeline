## Context

O projeto já possui Next.js 14 com App Router e TypeScript instalados, além de código-fonte significativo em `src/` (componentes, páginas, API routes, lib). No entanto, faltam ferramentas essenciais de qualidade e automação: ESLint, Prettier, Playwright configurado, GitHub Actions, `.env.example` e `.gitignore` completo. O pipeline CI não existe e não há garantias de qualidade automatizadas.

## Goals / Non-Goals

**Goals:**
- Configurar ESLint com `eslint-config-next` + regras estritas de TypeScript
- Adicionar Prettier com configuração consistente
- Configurar Playwright para testes E2E (Chromium)
- Criar GitHub Actions workflow com estágios: lint → typecheck → build
- Adicionar `.env.example` documentando variáveis do `config.yaml`
- Completar `.gitignore` com `.next/`, `test-results/`, `playwright-report/`
- Adicionar scripts npm: `lint`, `format`, `test:e2e`
- Fazer `npm run build` passar sem erros

**Non-Goals:**
- Implementar testes (será feito em mudanças seguintes)
- Configurar deploy ou preview deployments
- Configurar Supabase ou Clerk no CI (apenas variáveis de ambiente declaradas)
- Migrar para versão mais recente do Next.js
- Adicionar testes unitários (Vitest já configurado)

## Decisions

1. **ESLint com flat config (`eslint.config.mjs`)**
   - *Por que:* Next.js 14+ recomenda flat config; permite regras TypeScript estritas e integração com Prettier via `eslint-config-prettier`
   - *Alternativa:* `.eslintrc.json` — legado, ainda suportado mas em desuso
   - *Pacotes:* `eslint`, `eslint-config-next`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`

2. **Prettier com configuração explícita (`prettier.config.mjs`)**
   - *Por que:* Padroniza formatação; integração com ESLint evita conflitos
   - *Pacotes:* `prettier`, `eslint-config-prettier`

3. **Playwright configurado para Chromium apenas**
   - *Por que:* Projeto usa apenas Chromium conforme `config.yaml`; reduz tempo de instalação e execução
   - *Config:* `playwright.config.ts` com diretório `tests/` e output em `test-results/`

4. **GitHub Actions workflow em `.github/workflows/ci.yml`**
   - *Por que:* Pipeline único de qualidade com cache de npm e Playwright
   - *Estágios:* lint → typecheck → build
   - *E2E:* Separado em job condicional para não bloquear build
   - *Node 22* conforme `config.yaml`

5. **Scripts npm padronizados**
   - `lint`: ESLint em `src/`
   - `format`: Prettier --check
   - `test:e2e`: `npx playwright test`

## Risks / Trade-offs

- **[Médio] Flat config do ESLint** → Pode exigir ajustes se plugins não suportarem totalmente o formato. *Mitigação:* Usar `eslint.config.mjs` com fallback para `eslintrc` se necessário.
- **[Baixo] Regras estritas de TypeScript** → Podem gerar erros no código existente. *Mitigação:* Incluir regras progressivamente, começando com as recomendadas pelo `eslint-config-next`.
- **[Baixo] Playwright sem testes** → Configuração sem testes de validação. O workflow de CI irá verificar apenas lint/typecheck/build; testes E2E serão adicionados em mudança futura.
- **[Baixo] Dependências adicionais** → Novos pacotes podem introduzir vulnerabilidades. *Mitigação:* `npm audit` no pipeline (opcional).
