# Navigation & UI States

## Purpose

Define navigation flows between pages and standard UI states (loading, empty, error) across the application.

## Requirements

### Requirement: Navigation flow
The system SHALL provide seamless navigation between pages:
- Dashboard (`/dashboard`) → click project card → Project Detail (`/projects/[id]`)
- Dashboard → "Novo Projeto" → Create Project (`/projects/new`)
- Project Detail → "Editar" → Edit Project (`/projects/[id]/edit`)
- Edit Project → salvar → Project Detail (`/projects/[id]`)
- Create Project → salvar → Project Detail (`/projects/[id]`)
- Project Detail → back button → Dashboard (preserves scroll position)

#### Scenario: Back navigation preserves state
- **WHEN** the user navigates from dashboard to project detail and presses back
- **THEN** the dashboard restores its previous scroll position

### Requirement: Loading states
All pages SHALL display appropriate loading indicators while data is being fetched:
- Dashboard: skeleton cards (3 placeholder cards)
- Project Detail: skeleton header + skeleton task items (3 items)
- Create/Edit forms: no loading state needed (forms are client-rendered)

Loading states SHALL use a `Skeleton` component from the design system.

#### Scenario: Skeleton displays during data fetch
- **WHEN** data is being fetched
- **THEN** skeleton placeholders SHALL be displayed instead of content

### Requirement: Empty states
The system SHALL provide empty state components for:
- **Dashboard**: "Nenhum projeto encontrado" with CTA "Criar primeiro projeto" → links to `/projects/new`
- **Project Detail**: "Nenhuma tarefa encontrada" with CTA "Criar primeira tarefa" → opens create task modal

Empty states SHALL use an `EmptyState` component from the design system with icon, message, and optional CTA button.

#### Scenario: Empty state shows CTA
- **GIVEN** there are no projects
- **WHEN** the dashboard loads
- **THEN** the EmptyState component SHALL display with a CTA button

### Requirement: Error states
The system SHALL provide error state components for API failures:
- **Dashboard**: Error message with "Tentar novamente" button that refetches data
- **Project Detail**: Error message with "Tentar novamente" button that refetches data
- **Create/Edit forms**: Error message displayed inline on the form
- **Not found (404)**: "Projeto não encontrado" with link "Voltar para o Dashboard"

Error states SHALL use an `ErrorState` component from the design system with icon, message, and optional retry button.

#### Scenario: Error state shows retry option
- **GIVEN** an API request failed
- **WHEN** the error state is displayed
- **THEN** a "Tentar novamente" button SHALL be visible that retries the request

#### Scenario: 404 page shows navigation back
- **GIVEN** a project does not exist
- **WHEN** the 404 error state is displayed
- **THEN** a link "Voltar para o Dashboard" SHALL be visible
