## 1. API Helpers (auth, errors, response, validation)

- [x] 1.1 Create `src/lib/api/errors.ts` with `ApiError` class and `handleApiError` function
- [x] 1.2 Create `src/lib/api/response.ts` with response helpers (success, created, noContent)
- [x] 1.3 Create `src/lib/api/validation.ts` with `validateBody(schema)` helper
- [x] 1.4 Create `src/lib/api/auth.ts` with `getAuthUserId` and `requireAuth` helpers

## 2. Projects API Routes

- [x] 2.1 Implement `GET /api/v1/projects` (list) in `src/app/api/v1/projects/route.ts`
- [x] 2.2 Implement `POST /api/v1/projects` (create) in `src/app/api/v1/projects/route.ts`
- [x] 2.3 Implement `GET /api/v1/projects/[id]` (get by id) in `src/app/api/v1/projects/[id]/route.ts`
- [x] 2.4 Implement `PUT /api/v1/projects/[id]` (update) in `src/app/api/v1/projects/[id]/route.ts`
- [x] 2.5 Implement `DELETE /api/v1/projects/[id]` (delete) in `src/app/api/v1/projects/[id]/route.ts`

## 3. Tasks API Routes

- [x] 3.1 Implement `GET /api/v1/projects/[projectId]/tasks` (list by project) in `src/app/api/v1/projects/[projectId]/tasks/route.ts`
- [x] 3.2 Implement `POST /api/v1/projects/[projectId]/tasks` (create nested) in `src/app/api/v1/projects/[projectId]/tasks/route.ts`
- [x] 3.3 Implement `GET /api/v1/tasks/[id]` (get by id) in `src/app/api/v1/tasks/[id]/route.ts`
- [x] 3.4 Implement `PUT /api/v1/tasks/[id]` (update) in `src/app/api/v1/tasks/[id]/route.ts`
- [x] 3.5 Implement `DELETE /api/v1/tasks/[id]` (delete) in `src/app/api/v1/tasks/[id]/route.ts`
- [x] 3.6 Implement `PATCH /api/v1/projects/[projectId]/tasks/reorder` in `src/app/api/v1/projects/[projectId]/tasks/reorder/route.ts`

## 4. Tests

- [x] 4.1 Write unit tests for API helpers (errors, response, validation, auth)
- [x] 4.2 Write integration tests for Projects API endpoints
- [x] 4.3 Write integration tests for Tasks API endpoints
