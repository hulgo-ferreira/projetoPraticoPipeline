# Project Form Pages

## Purpose

Provide create and edit project forms for managing project metadata (title, description, color).

## Requirements

### Requirement: Create project page at `/projects/new`
The system SHALL provide a create project page at `/projects/new` with a form containing:
- **Title** (text input, required): Project name
- **Description** (textarea, optional): Project description
- **Color** (color picker or predefined colors, optional): Visual identifier

The form SHALL validate inputs client-side using Zod schemas before submission. On success, the user SHALL be redirected to the new project's detail page (`/projects/[id]`). On error, the form SHALL display field-level error messages.

#### Scenario: Create project form validates required fields
- **WHEN** the user submits the form without a title
- **THEN** the form SHALL display a validation error "Título é obrigatório"

#### Scenario: Create project succeeds
- **GIVEN** all required fields are filled
- **WHEN** the user submits the form
- **THEN** the project SHALL be created and the user redirected to `/projects/[id]`

#### Scenario: Create project shows API error
- **GIVEN** the API returns an error
- **WHEN** the user submits the form
- **THEN** the form SHALL display a general error message

### Requirement: Edit project page at `/projects/[id]/edit`
The system SHALL provide an edit project page at `/projects/[id]/edit` with a pre-filled form using the same `ProjectForm` component as the create page. The form SHALL load existing project data and allow updating title, description, and color.

On success, the user SHALL be redirected to the project detail page. On error, field-level error messages SHALL be displayed.

#### Scenario: Edit project loads existing data
- **WHEN** the user navigates to `/projects/[id]/edit`
- **THEN** the form SHALL be pre-filled with the project's current title, description, and color

#### Scenario: Edit project saves changes
- **GIVEN** the user has modified the project title
- **WHEN** the user submits the form
- **THEN** the project SHALL be updated and the user redirected to `/projects/[id]`

#### Scenario: Edit project shows 404 for non-existent project
- **GIVEN** the project ID does not exist
- **WHEN** the user navigates to `/projects/[id]/edit`
- **THEN** the page SHALL display a "Projeto não encontrado" message
