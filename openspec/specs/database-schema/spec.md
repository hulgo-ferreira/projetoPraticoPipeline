## Purpose

TBD — Define o schema do banco de dados (tables `projects` e `tasks`) com constraints, índices e trigger de `updated_at` para o sistema de gerenciamento de tarefas.

## Requirements

### Requirement: projects table
The system SHALL have a `projects` table with the following columns:
- `id` UUID PRIMARY KEY DEFAULT gen_random_uuid()
- `user_id` TEXT NOT NULL (Clerk user ID)
- `title` TEXT NOT NULL
- `description` TEXT
- `status` TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'archived'))
- `color` TEXT (hex color for visual identification)
- `created_at` TIMESTAMPTZ NOT NULL DEFAULT now()
- `updated_at` TIMESTAMPTZ NOT NULL DEFAULT now()

The table SHALL have an index on `user_id` for tenant filtering.

#### Scenario: Create projects table migration runs without errors
- **WHEN** the migration `001_create_projects.sql` is applied
- **THEN** the `projects` table exists with all specified columns, constraints, and indexes

#### Scenario: Projects table enforces status constraint
- **WHEN** a project is inserted with status `invalid_status`
- **THEN** the database SHALL reject the insert with a check constraint violation

### Requirement: tasks table
The system SHALL have a `tasks` table with the following columns:
- `id` UUID PRIMARY KEY DEFAULT gen_random_uuid()
- `project_id` UUID NOT NULL REFERENCES projects(id) ON DELETE CASCADE
- `user_id` TEXT NOT NULL (Clerk user ID)
- `title` TEXT NOT NULL
- `description` TEXT
- `status` TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'doing', 'done'))
- `priority` TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('low', 'medium', 'high'))
- `position` INTEGER NOT NULL DEFAULT 0 (ordering within a status column)
- `due_date` TIMESTAMPTZ
- `created_at` TIMESTAMPTZ NOT NULL DEFAULT now()
- `updated_at` TIMESTAMPTZ NOT NULL DEFAULT now()

The table SHALL have indexes on `project_id`, `user_id`, and a composite index on `(project_id, status, position)` for kanban queries.

#### Scenario: Create tasks table migration runs without errors
- **WHEN** the migration `002_create_tasks.sql` is applied
- **THEN** the `tasks` table exists with all specified columns, constraints, and indexes

#### Scenario: Tasks table enforces foreign key to projects
- **WHEN** a task is inserted with a non-existent `project_id`
- **THEN** the database SHALL reject the insert with a foreign key violation

#### Scenario: Deleting a project cascades to its tasks
- **WHEN** a project is deleted
- **THEN** all tasks referencing that project SHALL also be deleted

#### Scenario: Tasks position defaults to 0
- **WHEN** a task is inserted without specifying position
- **THEN** the position SHALL default to 0

### Requirement: updated_at trigger
The system SHALL have a database trigger that automatically updates the `updated_at` column on both `projects` and `tasks` tables whenever a row is updated.

#### Scenario: updated_at updates on row modification
- **WHEN** a row in `projects` or `tasks` is updated
- **THEN** the `updated_at` column SHALL be set to the current timestamp
