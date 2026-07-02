## ADDED Requirements

### Requirement: Consistent state components pattern

The system SHALL provide three state components for consistent data-fetching UI patterns: Loading, Empty, Error.

- All state components SHALL follow the same visual container pattern (centered, rounded, with icon/illustration)
- All state components SHALL accept `className` for custom styling
- All state components SHALL be accessible with proper ARIA attributes

#### Scenario: State components exist

- **WHEN** a page needs to show loading, empty, or error state
- **THEN** the corresponding component can be imported from `@/components/ui`

### Requirement: Loading state (Skeleton)

The system SHALL provide a `Skeleton` component with preset skeletons for common layouts.

- `Skeleton` SHALL render a pulsing placeholder with `animate-pulse`
- `Skeleton` SHALL accept `className` for width/height customization
- `CardSkeleton` SHALL match the dimensions of the `Card` component
- `TaskItemSkeleton` SHALL match the dimensions of a task list item

#### Scenario: Page loading state

- **WHEN** a page is fetching data
- **THEN** `CardSkeleton` or `TaskItemSkeleton` is rendered in place of actual content

### Requirement: Empty state

The system SHALL provide an `EmptyState` component for when no data is available.

- `EmptyState` SHALL display an icon (optional), title, description, and optional action button
- `EmptyState` SHALL support both link (`actionHref`) and function (`onAction`) for the action
- WARNING — EmptyState already EXISTS in `src/components/ui/empty-state.tsx`. No changes needed unless updating for dark mode.

#### Scenario: No projects

- **WHEN** user has no projects
- **THEN** EmptyState renders with an icon, "Nenhum projeto encontrado" title, and a "Criar projeto" action button

### Requirement: Error state

The system SHALL provide an `ErrorState` component for error/ failure scenarios.

- `ErrorState` SHALL display a warning icon, title (default: "Algo deu errado"), message, and optional retry button
- `ErrorState` SHALL accept `onRetry` callback for the retry button
- WARNING — ErrorState already EXISTS in `src/components/ui/error-state.tsx`. No changes needed unless updating for dark mode.

#### Scenario: Failed data fetch

- **WHEN** an API request fails
- **THEN** ErrorState renders with error message and a "Tentar novamente" retry button
- **THEN** clicking retry calls the `onRetry` callback

### Requirement: Dark mode support for existing state components

EmptyState and ErrorState SHALL respect dark mode via Tailwind `dark:` variants.

- EmptyState SHALL use `dark:bg-gray-800`, `dark:border-gray-600`, `dark:text-gray-300` for container and text
- ErrorState SHALL use `dark:bg-red-900/20`, `dark:border-red-800`, `dark:text-red-300` for container and text

#### Scenario: Empty state in dark mode

- **WHEN** dark mode is active and EmptyState is rendered
- **THEN** the component uses dark mode colors with proper contrast

#### Scenario: Error state in dark mode

- **WHEN** dark mode is active and ErrorState is rendered
- **THEN** the component uses dark mode colors with proper contrast
