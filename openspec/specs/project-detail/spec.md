# Project Detail Page

## Purpose

Provide a detailed view of a single project with its tasks, filtering, and task management actions.

## Requirements

### Requirement: Project detail page at `/projects/[id]`
The system SHALL provide a project detail page at `/projects/[id]` that displays project information and its tasks.

The page SHALL include:
- Project header showing: title, description (if any), color indicator
- "Editar" button linking to `/projects/[id]/edit`
- Filter controls for task status (`todo`, `doing`, `done`) and priority (`low`, `medium`, `high`), with an option to show all
- A task list showing `TaskItem` components, each with: title, status badge, priority indicator (color-coded), due date (if any), and action buttons
- A "Nova tarefa" button that opens the create task modal
- An `EmptyState` when the project has no tasks

#### Scenario: Project detail loads project and tasks
- **GIVEN** the user is authenticated
- **WHEN** the user navigates to `/projects/[id]`
- **THEN** the page SHALL display the project details and its tasks

#### Scenario: Project detail shows 404 for non-existent project
- **GIVEN** the project ID does not exist or belongs to another user
- **WHEN** the user navigates to `/projects/[id]`
- **THEN** the page SHALL display a "Projeto não encontrado" message

#### Scenario: Tasks are filtered by status
- **GIVEN** the project has tasks with various statuses
- **WHEN** the user selects a status filter
- **THEN** only tasks with the selected status SHALL be displayed

#### Scenario: Tasks are filtered by priority
- **GIVEN** the project has tasks with various priorities
- **WHEN** the user selects a priority filter
- **THEN** only tasks with the selected priority SHALL be displayed

#### Scenario: Tasks can be filtered by both status and priority
- **WHEN** both status and priority filters are active
- **THEN** only tasks matching both criteria SHALL be displayed

#### Scenario: New task button opens create task modal
- **WHEN** the user clicks "Nova tarefa"
- **THEN** the create task modal SHALL open (controlled via search param `?createTask=true`)

#### Scenario: Edit button navigates to edit page
- **WHEN** the user clicks "Editar"
- **THEN** the browser SHALL navigate to `/projects/[id]/edit`

#### Scenario: Project detail shows loading state
- **WHEN** the project detail is loading
- **THEN** the page SHALL display skeleton placeholders

#### Scenario: Project detail shows error state with retry
- **GIVEN** the API request fails
- **WHEN** the project detail attempts to load
- **THEN** the page SHALL display an error message with a "Tentar novamente" button
