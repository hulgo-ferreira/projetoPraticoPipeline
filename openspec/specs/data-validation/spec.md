## Purpose

TBD — Define schemas de validação Zod para projetos e tarefas, garantindo integridade dos dados na camada de aplicação.

## Requirements

### Requirement: Project validation schemas
The system SHALL provide Zod validation schemas in `src/lib/validation/project.ts`:
- `createProjectSchema`: Validates `title` (required, 1-255 chars), `description` (optional), `color` (optional, valid hex), `status` (optional, must be 'active' or 'archived')
- `updateProjectSchema`: Same fields as create but all optional with partial validation

#### Scenario: Create schema rejects empty title
- **WHEN** `createProjectSchema` is validated with `{title: ""}`
- **THEN** it SHALL return a validation error for the `title` field

#### Scenario: Create schema accepts valid input
- **WHEN** `createProjectSchema` is validated with `{title: "My Project", description: "A description", color: "#ff0000"}`
- **THEN** it SHALL return the parsed data without errors

#### Scenario: Create schema rejects invalid hex color
- **WHEN** `createProjectSchema` is validated with `{title: "Project", color: "not-a-color"}`
- **THEN** it SHALL return a validation error for the `color` field

### Requirement: Task validation schemas
The system SHALL provide Zod validation schemas in `src/lib/validation/task.ts`:
- `createTaskSchema`: Validates `project_id` (required, valid UUID), `title` (required, 1-255 chars), `description` (optional), `status` (optional, must be 'todo', 'doing', or 'done'), `priority` (optional, must be 'low', 'medium', or 'high'), `position` (optional, non-negative integer), `due_date` (optional, valid ISO date string)
- `updateTaskSchema`: Same fields as create but all optional with partial validation

#### Scenario: Create schema rejects invalid status
- **WHEN** `createTaskSchema` is validated with `{title: "Task", project_id: "uuid", status: "invalid"}`
- **THEN** it SHALL return a validation error for the `status` field

#### Scenario: Create schema accepts minimal valid input
- **WHEN** `createTaskSchema` is validated with `{title: "Task", project_id: "550e8400-e29b-41d4-a716-446655440000"}`
- **THEN** it SHALL return the parsed data without errors

#### Scenario: Update schema allows partial data
- **WHEN** `updateTaskSchema` is validated with `{status: "done"}`
- **THEN** it SHALL return the parsed data without errors
