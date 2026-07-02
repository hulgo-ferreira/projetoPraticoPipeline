## Purpose

TBD — Estabelecer a estrutura inicial do projeto Next.js + TypeScript com ferramentas de qualidade.

## Requirements

### Requirement: ESLint com regras estritas
The system SHALL provide an ESLint configuration using flat config (`eslint.config.mjs`) that enforces:
- Next.js recommended rules via `eslint-config-next`
- TypeScript strict rules via `@typescript-eslint`
- React hooks rules via `eslint-plugin-react-hooks`
- Compatibility with Prettier via `eslint-config-prettier`

#### Scenario: Lint passes on valid code
- **WHEN** code follows Next.js and TypeScript best practices
- **THEN** `npm run lint` exits with code 0 and no errors

#### Scenario: Lint catches TypeScript type misuse
- **WHEN** a file contains incorrect TypeScript types (e.g., `any` used where typed expected)
- **THEN** `npm run lint` reports the violation and exits with non-zero code

### Requirement: Prettier formatting
The system SHALL have a Prettier configuration (`prettier.config.mjs`) that defines:
- Single quotes
- Trailing commas (es5)
- Print width 100
- Tab width 2

#### Scenario: Code follows formatting rules
- **WHEN** all source files follow Prettier formatting
- **THEN** `npm run format` exits with code 0

#### Scenario: Misformatted code is detected
- **WHEN** a file has formatting that deviates from Prettier rules
- **THEN** `npm run format` exits with non-zero code

### Requirement: Playwright configurado
The system SHALL provide a Playwright configuration (`playwright.config.ts`) that:
- Targets Chromium only
- Sets test directory to `tests/`
- Outputs artifacts to `test-results/`
- Supports headless execution for CI

#### Scenario: Playwright configuration loads
- **WHEN** `npx playwright test --list` is executed
- **THEN** it lists available test files without errors

### Requirement: .env.example documentado
The system SHALL provide a `.env.example` file documenting all environment variables listed in `config.yaml`.

#### Scenario: .env.example exists
- **WHEN** the repository is cloned
- **THEN** `.env.example` is present with documented variables

### Requirement: .gitignore completo
The system SHALL provide a `.gitignore` that excludes:
- `.env`
- `node_modules/`
- `.next/`
- `test-results/`
- `playwright-report/`
- `.vercel/`

#### Scenario: Build artifacts are ignored
- **WHEN** `npm run build` runs
- **THEN** `.next/` is not tracked by git

### Requirement: Scripts npm padronizados
The system SHALL provide the following npm scripts:
- `lint`: runs `eslint src/`
- `format`: runs `prettier --check .`
- `test:e2e`: runs `npx playwright test`

#### Scenario: npm scripts are registered
- **WHEN** `npm run` is executed
- **THEN** `lint`, `format`, and `test:e2e` appear in the available scripts list

### Requirement: Build sem erros
The system SHALL compile successfully with `npm run build` before any feature implementation is considered complete.

#### Scenario: Build passes
- **WHEN** all quality gates pass
- **THEN** `npm run build` exits with code 0
