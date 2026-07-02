## Purpose

TBD — Fluxos de autenticação de usuário: cadastro, login, logout e gerenciamento de sessão via Clerk.

## Requirements

### Requirement: User can sign up
The system SHALL allow new users to create an account using email and password or OAuth providers (Google, GitHub).

#### Scenario: Successful sign-up with email
- **WHEN** a new user navigates to `/sign-up`, fills in email, password, and confirms password
- **THEN** the system creates a Clerk user account and redirects to `/dashboard`

#### Scenario: Successful sign-up with Google OAuth
- **WHEN** a new user navigates to `/sign-up` and clicks "Sign up with Google"
- **THEN** the system initiates Google OAuth flow and redirects to `/dashboard` after success

#### Scenario: Sign-up with existing email
- **WHEN** a user attempts to sign up with an email that already has an account
- **THEN** the system SHALL display an error message indicating the email is already in use

#### Scenario: Sign-up with weak password
- **WHEN** a user attempts to sign up with a password that does not meet minimum requirements
- **THEN** the system SHALL display a validation error with password requirements

### Requirement: User can sign in
The system SHALL allow existing users to sign in using email and password or OAuth providers.

#### Scenario: Successful sign-in with email and password
- **WHEN** a registered user navigates to `/sign-in`, enters email and password correctly
- **THEN** the system authenticates the user and redirects to `/dashboard`

#### Scenario: Successful sign-in with Google OAuth
- **WHEN** a registered user navigates to `/sign-in` and clicks "Sign in with Google"
- **THEN** the system authenticates via Google OAuth and redirects to `/dashboard`

#### Scenario: Sign-in with incorrect credentials
- **WHEN** a user enters an incorrect email or password
- **THEN** the system SHALL display an error message indicating invalid credentials

#### Scenario: Sign-in with unverified email
- **WHEN** a user signs up but has not verified their email, then attempts to sign in
- **THEN** the system SHALL prompt the user to verify their email before proceeding

### Requirement: User can sign out
The system SHALL allow authenticated users to sign out from the application.

#### Scenario: Successful sign-out
- **WHEN** an authenticated user clicks the "Sign out" button in the header
- **THEN** the system terminates the session and redirects to `/sign-in`

#### Scenario: Sign-out clears session
- **WHEN** a user signs out and then navigates to a protected route
- **THEN** the system SHALL redirect to `/sign-in`

### Requirement: Session persists across page reloads
The system SHALL maintain the user session across page reloads using Clerk session cookies.

#### Scenario: Session persists after refresh
- **WHEN** an authenticated user reloads the page
- **THEN** the system SHALL retain the session and keep the user authenticated

#### Scenario: Session expires after configured TTL
- **WHEN** a user's Clerk session token expires
- **THEN** the system SHALL redirect to `/sign-in` on the next request
