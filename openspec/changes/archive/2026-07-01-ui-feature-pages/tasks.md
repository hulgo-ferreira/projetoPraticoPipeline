## 1. Dashboard Page

- [x] 1.1 Create `src/app/dashboard/page.tsx` as Server Component with Suspense boundary
- [x] 1.2 Implement `ProjectGrid` component with ProjectCard rendering
- [x] 1.3 Implement search/filter input (Client Component) that filters projects by title
- [x] 1.4 Wire API call to fetch projects from `/api/v1/projects`
- [x] 1.5 Implement EmptyState for no projects scenario

## 2. Project Detail Page

- [x] 2.1 Create `src/app/projects/[id]/page.tsx` as Server Component
- [x] 2.2 Implement ProjectHeader with title, description, color, edit button
- [x] 2.3 Implement task filters (status + priority) as Client Component
- [x] 2.4 Implement TaskItem component with title, status badge, priority indicator, due date
- [x] 2.5 Wire API call to fetch project and tasks from `/api/v1/projects/[id]` and `/api/v1/tasks`

## 3. Create Project Form

- [x] 3.1 Create `src/app/projects/new/page.tsx` as Client Component
- [x] 3.2 Implement `ProjectForm` component with title, description, color fields
- [x] 3.3 Add client-side Zod validation on submit
- [x] 3.4 Wire form submission to `/api/v1/projects` POST and redirect on success
- [x] 3.5 Display field-level and API error messages

## 4. Edit Project Form

- [x] 4.1 Create `src/app/projects/[id]/edit/page.tsx` as Client Component
- [x] 4.2 Pre-fill form with existing project data fetched from API
- [x] 4.3 Wire form submission to `/api/v1/projects/[id]` PUT and redirect on success
- [x] 4.4 Display 404 state when project is not found

## 5. Task Modals

- [x] 5.1 Create `CreateTaskModal` component controlled by `?createTask=true` search param
- [x] 5.2 Create `EditTaskModal` component controlled by `?editTask=<id>` search param
- [x] 5.3 Implement modal form with title, description, priority, due date fields
- [x] 5.4 Wire create submission to `/api/v1/tasks` POST (refresh task list on success)
- [x] 5.5 Wire edit submission to `/api/v1/tasks/[id]` PUT (refresh task list on success)
- [x] 5.6 Implement cancel/backdrop close — remove search param from URL

## 6. Task Actions

- [x] 6.1 Implement complete/reopen toggle button (optimistic update via API)
- [x] 6.2 Implement delete button with confirmation dialog
- [x] 6.3 Wire delete to `/api/v1/tasks/[id]` DELETE (remove from list on success)
- [x] 6.4 Implement reorder up/down buttons with API persistence
- [x] 6.5 Wire reorder to `/api/v1/tasks/reorder` POST

## 7. States

- [x] 7.1 Add Skeleton components for loading states on dashboard and project detail
- [x] 7.2 Add EmptyState components for no projects and no tasks scenarios
- [x] 7.3 Add ErrorState components with retry button for API failures
- [x] 7.4 Add 404 error state for non-existent projects
- [x] 7.5 Ensure all pages handle loading/empty/error states
