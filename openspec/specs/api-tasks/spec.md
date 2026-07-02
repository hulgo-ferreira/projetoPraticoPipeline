## Purpose

TBD — Endpoints REST da API de tarefas: CRUD completo e reordenação com autenticação, validação e respostas padronizadas.

## Requirements

### Requirement: List tasks by project
The system SHALL provide `GET /api/v1/projects/[projectId]/tasks` that returns all tasks for a specific project.

- **WHEN** the project exists and belongs to the authenticated user and has tasks
- **THEN** the response SHALL have status 200 and body `{ data: Task[] }` ordered by `position` asc

- **WHEN** the project exists and has no tasks
- **THEN** the response SHALL have status 200 and body `{ data: [] }`

- **WHEN** the project does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

### Requirement: Create task (nested under project)
The system SHALL provide `POST /api/v1/projects/[projectId]/tasks` that creates a new task.

- **WHEN** a valid body `{ title: "New Task" }` is sent
- **THEN** the response SHALL have status 201, body `{ data: Task }`, and `Location` header pointing to `/api/v1/tasks/{id}`

- **WHEN** the body is missing required field `title`
- **THEN** the response SHALL have status 422 with validation error details

- **WHEN** the body has an invalid `status` (e.g. `"invalid"`)
- **THEN** the response SHALL have status 422 with validation error for `status`

- **WHEN** the project does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

#### Scenario: Created task is linked to the project
- **WHEN** `POST /api/v1/projects/[projectId]/tasks` is called with valid body
- **THEN** the created task SHALL have `project_id` set to the URL's `projectId` and `user_id` set to the authenticated user's ID

### Requirement: Get task by ID
The system SHALL provide `GET /api/v1/tasks/[id]` that returns a single task.

- **WHEN** the task exists and belongs to the authenticated user
- **THEN** the response SHALL have status 200 and body `{ data: Task }`

- **WHEN** the task does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

### Requirement: Update task
The system SHALL provide `PUT /api/v1/tasks/[id]` that updates a task (partial update semantics).

- **WHEN** a valid body `{ status: "done" }` is sent for an owned task
- **THEN** the response SHALL have status 200 and body `{ data: Task }` with the updated status

- **WHEN** the task does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the body contains invalid fields
- **THEN** the response SHALL have status 422

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

#### Scenario: Update only changes specified fields
- **WHEN** `PUT /api/v1/tasks/[id]` is called with `{ priority: "high" }`
- **THEN** only the `priority` field SHALL change; other fields SHALL remain unchanged

### Requirement: Delete task
The system SHALL provide `DELETE /api/v1/tasks/[id]` that deletes a task.

- **WHEN** the task exists and belongs to the authenticated user
- **THEN** the response SHALL have status 204 with no body

- **WHEN** the task does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401

### Requirement: Reorder tasks
The system SHALL provide `PATCH /api/v1/projects/[projectId]/tasks/reorder` that batch updates task positions.

- **WHEN** a valid body `{ tasks: [{ id: "uuid-1", position: 1 }, { id: "uuid-2", position: 2 }] }` is sent
- **THEN** the response SHALL have status 200 and body `{ data: { success: true } }`

- **WHEN** the body is missing required fields
- **THEN** the response SHALL have status 422

- **WHEN** the project does not exist or belongs to another user
- **THEN** the response SHALL have status 404

- **WHEN** the user is not authenticated
- **THEN** the response SHALL have status 401
