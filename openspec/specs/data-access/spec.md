## Purpose

TBD — Define a camada de acesso a dados (DAL), clientes Supabase e tipos TypeScript para operações CRUD com isolamento de tenant.

## Requirements

### Requirement: Supabase client configuration
The system SHALL provide two Supabase client instances:
- **Server client** (`src/lib/supabase/server.ts`): Uses service role key for server-side operations (API routes, server components)
- **Browser client** (`src/lib/supabase/client.ts`): Uses anon key for client-side operations

#### Scenario: Server client is configured with service role
- **WHEN** the server client is instantiated
- **THEN** it SHALL use `SUPABASE_SERVICE_ROLE_KEY` from environment variables

#### Scenario: Browser client is configured with anon key
- **WHEN** the browser client is instantiated
- **THEN** it SHALL use `NEXT_PUBLIC_SUPABASE_ANON_KEY` from environment variables

### Requirement: Projects data access layer
The system SHALL provide typed CRUD functions for projects in `src/lib/db/projects.ts`:
- `findAll(userId)`: Returns all projects for a user
- `findById(id, userId)`: Returns a single project by ID (scoped to user)
- `create(data, userId)`: Creates a new project
- `update(id, data, userId)`: Updates an existing project
- `remove(id, userId)`: Deletes a project (cascades to tasks)

All functions SHALL accept `userId` as a parameter and filter by it for tenant isolation.

#### Scenario: findAll returns only user's projects
- **WHEN** `findAll(userId)` is called
- **THEN** it SHALL return only projects where `user_id` matches the given userId

#### Scenario: findById returns null for non-owned project
- **WHEN** `findById(id, userId)` is called with a project owned by another user
- **THEN** it SHALL return null

#### Scenario: create inserts a project with correct user_id
- **WHEN** `create(data, userId)` is called
- **THEN** the created project SHALL have `user_id` set to the given userId

#### Scenario: remove deletes project and cascades to tasks
- **WHEN** `remove(id, userId)` is called
- **THEN** the project SHALL be deleted and all its tasks SHALL also be deleted

### Requirement: Tasks data access layer
The system SHALL provide typed CRUD functions for tasks in `src/lib/db/tasks.ts`:
- `findAll(projectId, userId)`: Returns all tasks for a project (scoped to user)
- `findById(id, userId)`: Returns a single task by ID (scoped to user)
- `create(data, userId)`: Creates a new task
- `update(id, data, userId)`: Updates an existing task
- `remove(id, userId)`: Deletes a task

Additionally, SHALL provide:
- `reorder(projectId, tasks, userId)`: Batch updates task positions within a project

#### Scenario: create assigns default position
- **WHEN** `create(data, userId)` is called without specifying position
- **THEN** the new task SHALL be assigned position 0

#### Scenario: reorder updates multiple task positions atomically
- **WHEN** `reorder(projectId, tasks, userId)` is called with an array of `{id, position}` pairs
- **THEN** all specified tasks SHALL have their positions updated

### Requirement: TypeScript types
The system SHALL define TypeScript types for all database entities in `src/types/database.ts`:
- `Project`: Full project row type
- `Task`: Full task row type
- `CreateProjectInput`: Shape for creating a project (omits id, user_id, timestamps)
- `UpdateProjectInput`: Partial shape for updating a project
- `CreateTaskInput`: Shape for creating a task
- `UpdateTaskInput`: Partial shape for updating a task

#### Scenario: Types match schema columns
- **WHEN** inspecting `Project` type
- **THEN** it SHALL contain all columns defined in the projects table
