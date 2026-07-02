## ADDED Requirements

### Requirement: Toast system

The system SHALL provide a Toast component to display temporary feedback messages to the user.

- Toasts SHALL support four variants: `success`, `error`, `warning`, `info`
- Each toast SHALL display a title, description (optional), and an icon matching the variant
- Toasts SHALL auto-dismiss after 5 seconds by default
- Toasts SHALL support manual dismiss via close button
- Toasts SHALL stack vertically with a maximum of 3 visible toasts
- Toasts SHALL use a React Context + Reducer pattern accessible via a `useToast()` hook
- Toasts SHALL animate in (slide down) and out (fade) with CSS transitions
- Toasts SHALL render in a fixed container at top-right corner with `z-50`

#### Scenario: Success toast on action

- **WHEN** a user performs a success action (e.g., creating a project)
- **THEN** a green toast appears at top-right with a checkmark icon and the success message
- **THEN** the toast auto-dismisses after 5 seconds

#### Scenario: Error toast on failure

- **WHEN** an API call fails
- **THEN** a red toast appears with an error icon and the error message

#### Scenario: Toast stack limit

- **WHEN** 4 or more toasts are triggered in quick succession
- **THEN** only 3 toasts are visible at any time
- **THEN** dismissed toasts are replaced by pending toasts from the queue

#### Scenario: Manual dismiss

- **WHEN** user clicks the close button on a toast
- **THEN** the toast immediately disappears

### Requirement: Spinner component

The system SHALL provide a reusable Spinner component for inline loading indication.

- Spinner SHALL render as an animated SVG circle (same as Button loading state)
- Spinner SHALL support `size` prop: `sm` (16px), `md` (24px), `lg` (32px)
- Spinner SHALL accept `className` for custom styling
- Spinner SHALL accept `label` prop for screen reader accessibility (default: "Carregando...")

#### Scenario: Inline spinner

- **WHEN** a component needs to show a loading state inline
- **THEN** the Spinner component renders an animated SVG with proper ARIA attributes

#### Scenario: Accessible spinner

- **WHEN** Spinner is rendered with a custom label
- **THEN** the SVG has `role="status"` and a `<span className="sr-only">` with the label text

### Requirement: Component index exports

The system SHALL maintain a barrel export file `src/components/ui/index.ts` that exports all UI components.

- Toast and Spinner SHALL be added to the existing index.ts exports

#### Scenario: New component exports

- **WHEN** a file imports from `@/components/ui`
- **THEN** Toast, Spinner, and all previously existing components are available
