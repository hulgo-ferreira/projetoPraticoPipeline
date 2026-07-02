## Purpose

TBD — Pipeline CI minimalista que executa lint, typecheck e build.

## Requirements

### Requirement: CI pipeline with quality gates
The system SHALL have a GitHub Actions workflow (`.github/workflows/ci.yml`) triggered on push and pull_request to `main` that runs:
1. Lint (`npm run lint`)
2. Typecheck (`npx tsc --noEmit`)
3. Build (`npm run build`)

#### Scenario: CI triggers on push to main
- **WHEN** a push is made to the `main` branch
- **THEN** the CI workflow runs lint, typecheck, and build stages

#### Scenario: CI triggers on pull request
- **WHEN** a pull request is opened against `main`
- **THEN** the CI workflow runs lint, typecheck, and build stages

#### Scenario: Lint failure blocks pipeline
- **WHEN** lint fails
- **THEN** the workflow reports failure and subsequent stages may be skipped

#### Scenario: Typecheck failure blocks pipeline
- **WHEN** typecheck fails
- **THEN** the workflow reports failure and build stage is skipped

#### Scenario: Build failure blocks pipeline
- **WHEN** build fails
- **THEN** the workflow reports failure

### Requirement: Cache de dependências
The CI workflow SHALL cache `node_modules` and Playwright browsers to speed up subsequent runs.

#### Scenario: npm cache is used
- **WHEN** the CI workflow runs
- **THEN** `node_modules` is restored from cache if available

### Requirement: Node version configurável
The CI workflow SHALL use Node.js version 22 as specified in `config.yaml`.

#### Scenario: Correct Node version
- **WHEN** the CI workflow runs
- **THEN** it uses Node.js 22.x
