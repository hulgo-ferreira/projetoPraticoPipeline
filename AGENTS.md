# AGENTS.md

> Instruções operacionais para o agente neste projeto. Carregado em tempo de execução — não é documentação para humanos.

---

## 1. Stack Tecnológica

| Camada        | Tecnologia                                                   |
|---------------|--------------------------------------------------------------|
| CI/CD         | GitHub Actions (workflows `.github/workflows/*.yml`)         |
| Testes E2E    | Playwright (`npx playwright test`)                           |
| Linguagem     | Node.js / TypeScript (a definir conforme implementação)      |
| Versionamento | Git                                                          |

---

## 2. Estrutura do Monorepo

```
projetoPratico/
├── .env                   # Variáveis locais (gitignorado)
├── .gitignore
├── AGENTS.md              # Este arquivo
├── opencode.json          # Config MCP (Playwright, Context7, Stitch)
├── README.md
├── docs/
│   ├── problem.md         # Contexto e problema
│   ├── prd.md             # Requisitos do produto
│   ├── spec.md            # Especificações técnicas
│   ├── architecture.md    # Arquitetura do sistema
│   └── design.md          # Decisões de design
└── .github/
    └── workflows/         # GitHub Actions pipelines
```

---

## 3. Comportamento do Agente (Karpathy)

1. **Pense antes de codificar** — explicite premissas, ambiguidades e alternativas antes de implementar.
2. **Simplicidade primeiro** — código mínimo que resolve o problema. Zero abstrações especulativas.
3. **Mudanças cirúrgicas** — mexa apenas no que foi pedido. Não refatore código adjacente.
4. **Execução orientada a metas** — defina critérios de sucesso verificáveis antes de começar.

---

## 4. Comandos

### Setup
```bash
npm install                       # Instalar dependências
npx playwright install            # Instalar browsers do Playwright
```

### Banco de Dados
*(N/A — projeto sem banco no momento. Se adicionado, usar migration tool definida em spec.md)*

### Build
```bash
npm run build                     # Compilar TypeScript (se aplicável)
```

### Run
```bash
npm run dev                       # Servidor de desenvolvimento (se aplicável)
```

### Testes
```bash
npx playwright test               # Rodar todos os testes E2E
npx playwright test --ui          # Modo interativo (UI)
npx playwright show-report        # Abrir relatório HTML
```

---

## 5. Regras de Qualidade

- **Definição de pronto**: só considere uma tarefa concluída quando `npx playwright test` retornar zero.
- **Workflows do GitHub Actions** devem ser validados com `act` localmente ou em branch antes de merge.
- **Nomes de commits**: `tipo(escopo): mensagem` (ex: `feat(pipeline): add lint stage`).

### Logging e Debug

- Para depurar testes Playwright: `npx playwright test --debug`
- Screenshots e traces são gerados em `test-results/` — inspecione antes de reportar bug.

---

## 6. Governança e Autonomia no Terminal

| Nível | Ação |
|-------|------|
| **Always do** | Editar arquivos em `src/`, `docs/`, `.github/workflows/`; rodar testes; instalar dependências; criar commits |
| **Ask first** | Alterar `opencode.json`; modificar `.github/` em ramo protegido; deletar arquivos |
| **Never do** | Expor `.env` no diff; commitar secrets; forçar push (`--force`); alterar git hooks |

---

## 7. Uso do Context7 MCP

O projeto possui o **Context7 MCP** configurado (`opencode.json`). Use-o para consultar documentação oficial atualizada:

- **Context7**: `context7_query-docs` / `context7_resolve-library-id` para buscar docs de Playwright, GitHub Actions, Node.js etc.
- Antes de implementar algo com biblioteca externa, consulte o Context7 primeiro em vez de confiar em conhecimento interno.

---

## 8. Referências da Documentação do Projeto

Leia SEMPRE estes arquivos antes de implementar ou sugerir mudanças arquiteturais:

| Arquivo | Conteúdo |
|---------|----------|
| `docs/problem.md` | Problema e contexto de negócio |
| `docs/prd.md` | Requisitos do produto |
| `docs/spec.md` | Especificações técnicas |
| `docs/architecture.md` | Decisões arquiteturais |
| `docs/design.md` | Decisões de design |

---

## 9. Aprendizado Contínuo

Após **cada mudança substancial**, registre:

1. **O que foi feito** — 1-2 linhas sobre a alteração.
2. **Lições aprendidas** — algo que poderia ter sido feito diferente?
3. **Sugestão de melhoria** — para o próprio AGENTS.md ou para o processo.

Mantenha este ciclo curto: reflexão leve após cada tarefa, sem burocracia.

---

## 10. Lições Aprendidas (authentication-clerk)

### O que foi feito
Implementação completa de autenticação Clerk em Next.js 14: middleware, provider, auth pages, webhook para sync com Supabase, testes unitários e de integração.

### Lições aprendidas
1. **jsdom v27+ e ESM**: `@asamuzakjp/css-color@4.x` requer ESM (`@csstools/css-calc`), quebrando o ambiente `jsdom` no vitest com Node.js 20. Solução: downgrade para `jsdom@^25.0.0`.
2. **vi.mock hoisting e closures**: `vi.mock()` factories são hoisted por cima de `const mockX = vi.fn()`. A factory captura a variável no TDZ (temporal dead zone), resultando em `undefined`. Solução: mockar apenas módulos externos, não o módulo local sob teste.
3. **@testing-library/react peer deps**: `@testing-library/react@16` requer `@testing-library/dom` como peer dep explícita. `npm install --legacy-peer-deps` não instala peer deps automaticamente.
4. **vitest include pattern**: Padrão `include: ['tests/**/*.test.ts']` não captura `.test.tsx`. Necessário adicionar explicitamente.
5. **esbuild + jsx: preserve**: `tsconfig.json` com `jsx: "preserve"` faz esbuild não transformar JSX. Configurar `esbuild: { jsx: 'automatic' }` no `vitest.config.ts` resolve.

### Sugestão de melhoria
Adicionar ao `AGENTS.md` uma seção de "armadilhas conhecidas" com as soluções acima para acelerar futuras configurações de teste com vitest + jsdom + testing-library.
