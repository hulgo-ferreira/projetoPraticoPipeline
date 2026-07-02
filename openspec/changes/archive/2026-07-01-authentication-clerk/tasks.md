## 1. Setup & Configuration

- [x] 1.1 Add Clerk environment variables to `.env.local` (publishable key, secret key)
- [x] 1.2 Wrap root layout with `<ClerkProvider>` inside `<body>`
- [x] 1.3 Create `src/app/(auth)/layout.tsx` with a public-auth layout (ClerkProvider + centered card)

## 2. Auth Pages

- [x] 2.1 Create `src/app/(auth)/sign-in/[[...sign-in]]/page.tsx` using Clerk's `<SignIn />` component
- [x] 2.2 Create `src/app/(auth)/sign-up/[[...sign-up]]/page.tsx` using Clerk's `<SignUp />` component
- [x] 2.3 Verify redirect after sign-in points to `/dashboard`

## 3. Middleware

- [x] 3.1 Create `src/middleware.ts` with `clerkMiddleware()` protecting routes
- [x] 3.2 Configure `matcher` to exclude static files, Next.js internals, and public routes
- [x] 3.3 Configure public routes: `/`, `/sign-in(.*)`, `/sign-up(.*)`, `/sso-callback(.*)`

## 4. Server Utilities

- [x] 4.1 Refactor `src/lib/api/auth.ts` — add `currentUser()` returning Clerk user data
- [x] 4.2 Keep `requireAuth()` for Route Handlers (throws ApiError on missing auth)
- [x] 4.3 Create `requireAuth()` Server Component helper that redirects to `/sign-in`

## 5. Client Hooks & Components

- [x] 5.1 Create `src/lib/auth/use-current-user.ts` hook wrapping `useUser()` from Clerk
- [x] 5.2 Create `src/components/features/user-header.tsx` showing avatar, name, and sign-out button
- [x] 5.3 Add `<UserHeader />` to the root layout

## 6. Webhook - Clerk to Supabase Sync

- [x] 6.1 Create Supabase migration for `users` table: `id`, `clerk_id`, `email`, `name`, `avatar_url`, timestamps
- [x] 6.2 Install `svix` package for webhook signature verification
- [x] 6.3 Create `src/app/api/v1/webhooks/clerk/route.ts` handling `user.created`, `user.updated`, `user.deleted`
- [x] 6.4 Implement upsert logic for idempotent webhook processing
- [x] 6.5 Create `src/lib/db/users.ts` with `upsertUser`, `deleteUser` functions
- [x] 6.6 Add `CLERK_WEBHOOK_SECRET` to `.env.example`

## 7. Tests

- [x] 7.1 Write unit test for `auth.ts`: `currentUser()` returns null when unauthenticated
- [x] 7.2 Write unit test for `auth.ts`: `requireAuth()` (Route Handler) throws ApiError when unauthenticated
- [x] 7.3 Write unit test for `use-current-user.ts`: returns user data when authenticated
- [x] 7.4 Write unit test for `user-header.tsx`: renders loading skeleton, user name, and sign-in link
- [x] 7.5 Write integration test: middleware redirects unauthenticated requests to `/sign-in`
- [x] 7.6 Write integration test: middleware allows public routes (`/`, `/sign-in`)
- [ ] 7.7 Write E2E test: sign-up flow creates account and redirects to dashboard
- [ ] 7.8 Write E2E test: sign-in flow with valid credentials
- [ ] 7.9 Write E2E test: accessing protected route without auth redirects to sign-in

## 8. Verification

- [x] 8.1 Run `npm run lint` — zero errors
- [x] 8.2 Run `npx tsc --noEmit` — zero errors
- [ ] 8.3 Run `npx playwright test` — all tests pass (requires dev server running)

---
**Note:** 17 pre-existing test failures remain in `tests/unit/db/projects.test.ts` (7), `tests/unit/db/tasks.test.ts` (2), `tests/integration/supabase.test.ts` (4), `tests/integration/api/projects.test.ts` (2), `tests/integration/api/tasks.test.ts` (2) — these are not caused by this change.
