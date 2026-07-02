# Dashboard Page

## Purpose

Provide the main landing page for authenticated users to view and access their projects.

## Requirements

### Requirement: Dashboard page at `/dashboard`
The system SHALL provide a dashboard page at the `/dashboard` route that displays the authenticated user's projects.

The page SHALL include:
- A page header with title "Meus Projetos" and a "Novo Projeto" button linking to `/projects/new`
- A search/filter input that filters projects by title client-side
- A grid of `ProjectCard` components, each showing: title, truncated description (max 100 chars), color indicator, task count
- An `EmptyState` component when the user has no projects, with message "Nenhum projeto encontrado" and CTA button "Criar primeiro projeto"

#### Scenario: Dashboard loads user projects
- **GIVEN** the user is authenticated
- **WHEN** the user navigates to `/dashboard`
- **THEN** the page SHALL display all projects belonging to the authenticated user

#### Scenario: Dashboard shows empty state
- **GIVEN** the authenticated user has no projects
- **WHEN** the dashboard loads
- **THEN** the page SHALL display the empty state with CTA to create a project

#### Scenario: Search filters projects by title
- **GIVEN** the dashboard displays multiple projects
- **WHEN** the user types in the search input
- **THEN** the project list SHALL filter to only show projects whose title contains the search text (case-insensitive)

#### Scenario: Clicking project card navigates to project detail
- **WHEN** the user clicks a ProjectCard
- **THEN** the browser SHALL navigate to `/projects/[id]`

#### Scenario: New project button navigates to create form
- **WHEN** the user clicks "Novo Projeto"
- **THEN** the browser SHALL navigate to `/projects/new`

#### Scenario: Dashboard shows loading state
- **WHEN** the dashboard is loading projects
- **THEN** the page SHALL display skeleton placeholders instead of the project grid

#### Scenario: Dashboard shows error state with retry
- **GIVEN** the API request fails
- **WHEN** the dashboard attempts to load projects
- **THEN** the page SHALL display an error message with a "Tentar novamente" button
