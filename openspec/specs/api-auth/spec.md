## Purpose

TBD — Funções utilitárias de autenticação para uso em API routes: extração do userId da sessão Clerk e proteção de rotas de API.

## Requirements

### Requirement: Auth helper (getAuthUserId)
The system SHALL provide `src/lib/api/auth.ts` with a function `getAuthUserId()` that extracts the authenticated user's ID from the current request.

- **WHEN** the user is authenticated
- **THEN** `getAuthUserId()` SHALL return the user's Clerk ID as a string

- **WHEN** the user is not authenticated
- **THEN** `getAuthUserId()` SHALL return null

#### Scenario: Works with Next.js Auth() from Clerk
- **WHEN** `auth()` from `@clerk/nextjs` returns a userId
- **THEN** `getAuthUserId()` SHALL return that userId

### Requirement: requireAuth helper
The system SHALL provide a `requireAuth()` function that returns the userId or throws an API-compatible 401 error.

- **WHEN** the user is authenticated
- **THEN** `requireAuth()` SHALL return the user's ID

- **WHEN** the user is not authenticated
- **THEN** `requireAuth()` SHALL throw an `ApiError` with status 401

#### Scenario: requireAuth used in all route handlers
- **WHEN** any protected route handler is called
- **THEN** it SHALL call `requireAuth()` before processing the request
