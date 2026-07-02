## Purpose

TBD — Endpoints REST da API de projetos: CRUD completo com autenticação, validação e respostas padronizadas.

## Requirements

### Requirement: List projects
The system SHALL provide `GET /api/v1/projects` that returns all projects for the authenticated user.

- **WHEN** the user is authenticated and has projects
- **THEN** the response SHALL have status 200 and body `{ data: Project[] }` ordered by `created_at` desc

- **WHEN** the user is authenticated and has no projects
- **THEN** the response SHALL have status 200 and body `{ data: [] }`

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

### Requirement: Create project
The system SHALL provide `POST /api/v1/projects` that creates a new project.

- **WHEN** a valid body `{ title: "My Project" }` is sent
- **THEN** the response SHALL have status 201, body `{ data: Project }`, and `Location` header pointing to `/api/v1/projects/{id}`

- **WHEN** the body is missing required field `title`
- **THEN** the response SHALL have status 422 with validation error details

- **WHEN** the body has an invalid `color` (e.g. `"not-a-color"`)
- **THEN** the response SHALL have status 422 with validation error for `color`

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

#### Scenario: POST creates project with user_id
- **WHEN** `POST /api/v1/projects` is called with valid body
- **THEN** the created project SHALL have `user_id` set to the authenticated user's ID

### Requirement: Get project by ID
The system SHALL provide `GET /api/v1/projects/[id]` that returns a single project.

- **WHEN** the project exists and belongs to the authenticated user
- **THEN** the response SHALL have status 200 and body `{ data: Project }`

- **WHEN** the project does not exist or belongs to another user
- **THEN** the response SHALL have status 404 with body `{ error: { type: "not_found", detail: string } }`

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

### Requirement: Update project
The system SHALL provide `PUT /api/v1/projects/[id]` that updates a project (partial update semantics).

- **WHEN** a valid body `{ title: "Updated Title" }` is sent for an owned project
- **THEN** the response SHALL have status 200 and body `{ data: Project }` with the updated title

- **WHEN** the project does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the body contains invalid fields (e.g. empty title)
- **THEN** the response SHALL have status 422 with validation error details

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

#### Scenario: Update only changes specified fields
- **WHEN** `PUT /api/v1/projects/[id]` is called with `{ description: "New desc" }`
- **THEN** only the `description` field SHALL change; `title` and other fields SHALL remain unchanged

### Requirement: Delete project
The system SHALL provide `DELETE /api/v1/projects/[id]` that deletes a project and its tasks.

- **WHEN** the project exists and belongs to the authenticated user
- **THEN** the response SHALL have status 204 with no body, and the project and its tasks SHALL be deleted

- **WHEN** the project does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401
