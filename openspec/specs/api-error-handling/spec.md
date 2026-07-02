## Purpose

TBD — Padronização de respostas de erro da API REST: formato consistente para erros de validação, autenticação, recurso não encontrado e erros internos do servidor.

## Requirements

### Requirement: Validation error response
The system SHALL return a consistent validation error response for all endpoints when Zod validation fails.

- **WHEN** an endpoint receives invalid input data
- **THEN** the response SHALL have:
  - Status 422
  - Body format: `{ error: { type: "validation_error", detail: string, errors: [{ field: string, message: string }] } }`

#### Scenario: Multiple validation errors are reported
- **WHEN** a request body has multiple invalid fields (e.g. empty title and invalid color)
- **THEN** the `errors` array SHALL contain entries for each invalid field

### Requirement: Authentication error response
The system SHALL return a consistent authentication error when the user is not logged in.

- **WHEN** an unauthenticated request reaches a protected endpoint
- **THEN** the response SHALL have:
  - Status 401
  - Body format: `{ error: { type: "auth_error", detail: string } }`

### Requirement: Not found error response
The system SHALL return a consistent not found response when a resource does not exist or does not belong to the user.

- **WHEN** a requested resource is not found or not owned by the user
- **THEN** the response SHALL have:
  - Status 404
  - Body format: `{ error: { type: "not_found", detail: string } }`

#### Scenario: 404 for non-owned resources
- **WHEN** a user tries to access a resource owned by another user
- **THEN** the response SHALL be 404 (not 403) to avoid leaking resource existence

### Requirement: Internal server error response
The system SHALL return a consistent error response for unexpected server errors.

- **WHEN** an unexpected error occurs (e.g. database connection failure)
- **THEN** the response SHALL have:
  - Status 500
  - Body format: `{ error: { type: "internal_error", detail: "An unexpected error occurred" } }`

#### Scenario: Error details are hidden in production
- **WHEN** a 500 error occurs
- **THEN** the error detail SHALL NOT expose internal error messages or stack traces
