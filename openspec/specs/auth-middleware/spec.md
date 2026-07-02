## Purpose

TBD — Middleware de autenticação que protege rotas e redireciona usuários não autenticados.

## Requirements

### Requirement: Unauthenticated requests redirect to sign-in
The system SHALL redirect unauthenticated users to `/sign-in` when they attempt to access protected routes.

#### Scenario: Access dashboard without auth
- **WHEN** an unauthenticated user navigates to `/dashboard`
- **THEN** the system SHALL redirect to `/sign-in`

#### Scenario: Access projects without auth
- **WHEN** an unauthenticated user navigates to `/projects`
- **THEN** the system SHALL redirect to `/sign-in`

#### Scenario: Access API routes without auth
- **WHEN** an unauthenticated request is made to `/api/v1/projects`
- **THEN** the system SHALL return a 401 HTTP status with an authentication error

#### Scenario: Access task API without auth
- **WHEN** an unauthenticated request is made to `/api/v1/tasks/*`
- **THEN** the system SHALL return a 401 HTTP status with an authentication error

#### Scenario: Redirect preserves original URL
- **WHEN** an unauthenticated user attempts to access `/projects/123`
- **THEN** the system SHALL redirect to `/sign-in` with the original URL as a redirect parameter

### Requirement: Public routes are accessible without auth
The system SHALL allow unauthenticated access to public routes: `/`, `/sign-in`, `/sign-up`, `/sso-callback`.

#### Scenario: Access landing page without auth
- **WHEN** an unauthenticated user navigates to `/`
- **THEN** the system SHALL render the page without redirect

#### Scenario: Access sign-in without auth
- **WHEN** an unauthenticated user navigates to `/sign-in`
- **THEN** the system SHALL render the sign-in page without redirect

#### Scenario: Access sso-callback without auth
- **WHEN** an unauthenticated user navigates to `/sso-callback`
- **THEN** the system SHALL process the OAuth callback without redirect

### Requirement: Middleware is applied to matching routes
The system SHALL apply Clerk middleware only to routes matching the configured matcher pattern, excluding static files and Next.js internals.

#### Scenario: Static files bypass middleware
- **WHEN** a request is made to `/favicon.ico` or `/images/logo.png`
- **THEN** the system SHALL serve the file without middleware processing

#### Scenario: Next.js internals bypass middleware
- **WHEN** a request is made to `/_next/static/*`
- **THEN** the system SHALL serve the asset without middleware processing
