## 1. Database Schema & Migrations

- [x] 1.1 Initialize Supabase project and create `supabase/migrations/` directory
- [x] 1.2 Create migration `001_create_projects.sql` with projects table, indexes, and constraints
- [x] 1.3 Create migration `002_create_tasks.sql` with tasks table, indexes, foreign key, and constraints
- [x] 1.4 Create migration `003_updated_at_trigger.sql` with trigger function for automatic updated_at

## 2. TypeScript Types

- [x] 2.1 Create `src/types/database.ts` with `Project`, `Task` row types
- [x] 2.2 Add `CreateProjectInput`, `UpdateProjectInput`, `CreateTaskInput`, `UpdateTaskInput` types
- [x] 2.3 Export enums for `ProjectStatus`, `TaskStatus`, `Priority`

## 3. Supabase Client Configuration

- [x] 3.1 Create `src/lib/supabase/server.ts` with service role client
- [x] 3.2 Create `src/lib/supabase/client.ts` with anon key client

## 4. Data Access Layer

- [x] 4.1 Implement `src/lib/db/projects.ts` with findAll, findById, create, update, remove
- [x] 4.2 Implement `src/lib/db/tasks.ts` with findAll, findById, create, update, remove, reorder

## 5. Validation Schemas

- [x] 5.1 Create `src/lib/validation/project.ts` with createProjectSchema and updateProjectSchema
- [x] 5.2 Create `src/lib/validation/task.ts` with createTaskSchema and updateTaskSchema

## 6. Tests

- [x] 6.1 Write unit tests for validation schemas (Zod)
- [x] 6.2 Write unit tests for DAL functions (with mocked Supabase client)
- [x] 6.3 Write integration tests for Supabase client connection
