## Purpose

TBD — Sincronização de dados de usuários entre Clerk e Supabase via webhooks.

## Requirements

### Requirement: Webhook receives Clerk user events
The system SHALL expose a webhook endpoint at `POST /api/v1/webhooks/clerk` that receives Clerk user lifecycle events.

#### Scenario: User created event
- **WHEN** Clerk emits a `user.created` event
- **THEN** the system SHALL create a record in the `users` Supabase table with the Clerk user ID, email, name, and avatar URL

#### Scenario: User updated event
- **WHEN** Clerk emits a `user.updated` event
- **THEN** the system SHALL update the corresponding record in the `users` Supabase table

#### Scenario: User deleted event
- **WHEN** Clerk emits a `user.deleted` event
- **THEN** the system SHALL either soft-delete or remove the corresponding record from the `users` Supabase table

#### Scenario: Invalid webhook signature
- **WHEN** a request is made to the webhook endpoint without a valid Svix signature
- **THEN** the system SHALL return a 401 HTTP status

### Requirement: Webhook handler is idempotent
The system SHALL handle duplicate webhook events without side effects.

#### Scenario: Duplicate user created event
- **WHEN** Clerk emits a duplicate `user.created` event for the same user
- **THEN** the system SHALL upsert the user record instead of failing with a duplicate key error

#### Scenario: User updated before created
- **WHEN** Clerk emits a `user.updated` event before the corresponding `user.created` event has been processed
- **THEN** the system SHALL upsert the user record, creating it if it does not exist

### Requirement: Users table exists in Supabase
The system SHALL have a `users` table in Supabase with columns matching Clerk user data.

#### Scenario: Users table schema
- **WHEN** the Supabase migration is applied
- **THEN** the `users` table SHALL have columns: `id` (UUID, PK), `clerk_id` (text, unique), `email` (text), `name` (text), `avatar_url` (text, nullable), `created_at` (timestamp), `updated_at` (timestamp)

#### Scenario: Foreign key from projects to users
- **WHEN** a project is created
- **THEN** the `user_id` column in the `projects` table SHALL reference the `clerk_id` in the `users` table
