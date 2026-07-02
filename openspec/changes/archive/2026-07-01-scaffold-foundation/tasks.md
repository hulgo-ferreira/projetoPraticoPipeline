## 1. Instalação de Dependências

- [x] 1.1 Instalar pacotes ESLint: `eslint`, `eslint-config-next`, `@typescript-eslint/eslint-plugin`, `@typescript-eslint/parser`, `eslint-config-prettier`, `eslint-plugin-react`, `eslint-plugin-react-hooks`
- [x] 1.2 Instalar pacotes Prettier: `prettier`, `eslint-config-prettier`
- [x] 1.3 Instalar `@playwright/test` e Playwright browsers (Chromium)

## 2. Configuração ESLint

- [x] 2.1 Criar `eslint.config.mjs` com flat config, regras Next.js + TypeScript + Prettier
- [x] 2.2 Verificar que `npm run lint` passa no código existente (ajustar regras se necessário)

## 3. Configuração Prettier

- [x] 3.1 Criar `prettier.config.mjs` com single quotes, trailing commas es5, printWidth 100, tabWidth 2
- [x] 3.2 Verificar que `npx prettier --check .` passa (ou formatar arquivos existentes)

## 4. Configuração Playwright

- [x] 4.1 Criar `playwright.config.ts` com Chromium, diretório `tests/`, output `test-results/`
- [x] 4.2 Verificar que `npx playwright test --list` funciona

## 5. Pipeline CI/CD

- [x] 5.1 Criar `.github/workflows/ci.yml` com triggers push/PR para main
- [x] 5.2 Adicionar jobs: lint, typecheck, build com cache de npm e Node 22

## 6. Arquivos de Configuração do Projeto

- [x] 6.1 Criar `.env.example` com todas as variáveis do `config.yaml`
- [x] 6.2 Atualizar `.gitignore` com `.next/`, `test-results/`, `playwright-report/`, `.vercel/`

## 7. Scripts npm e Validação Final

- [x] 7.1 Adicionar scripts `lint`, `format`, `test:e2e` ao `package.json`
- [x] 7.2 Rodar `npm run lint`, `npx tsc --noEmit` e `npm run build` — todos devem passar
