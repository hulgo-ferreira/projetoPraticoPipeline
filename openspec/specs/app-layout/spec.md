## ADDED Requirements

### Requirement: Main layout with sidebar navigation

The system SHALL provide a main application layout with a collapsible sidebar for authenticated pages.

- The layout SHALL extend the existing root layout (`src/app/layout.tsx`)
- The layout SHALL render a sidebar on the left with navigation items: Dashboard, Projects
- Each nav item SHALL have an icon and label
- The sidebar SHALL be collapsible: on desktop, it minimizes to icon-only (64px); on mobile, it becomes a drawer overlay
- On desktop (>= 1024px), the sidebar SHALL default to expanded state
- On mobile (< 768px), the sidebar SHALL be hidden by default and open as an overlay drawer
- The sidebar toggle button SHALL be visible in the header area
- When sidebar is collapsed on desktop, nav items SHALL show a tooltip on hover
- The sidebar state (expanded/collapsed) SHALL persist in localStorage
- The main content area SHALL adjust its left margin based on sidebar state (expanded: ml-64, collapsed: ml-16)

#### Scenario: Sidebar navigation to Dashboard

- **WHEN** user clicks "Dashboard" in the sidebar
- **THEN** the browser navigates to `/dashboard`

#### Scenario: Sidebar navigation to Projects

- **WHEN** user clicks "Projetos" in the sidebar
- **THEN** the browser navigates to `/projects`

#### Scenario: Collapse sidebar on desktop

- **WHEN** user clicks the collapse toggle button
- **THEN** the sidebar shrinks to icon-only width (64px)
- **THEN** nav labels are hidden
- **THEN** the main content area expands to fill the space

#### Scenario: Expand sidebar on desktop

- **WHEN** user clicks the expand toggle button while sidebar is collapsed
- **THEN** the sidebar expands to full width (256px)
- **THEN** nav labels are visible again

#### Scenario: Sidebar state persists across page reload

- **WHEN** user collapses the sidebar and reloads the page
- **THEN** the sidebar remains collapsed
- **WHEN** user expands the sidebar and reloads the page
- **THEN** the sidebar remains expanded

#### Scenario: Mobile sidebar drawer opens

- **WHEN** viewport width is less than 768px and user clicks the hamburger menu
- **THEN** a sidebar drawer slides in from the left with a backdrop overlay
- **THEN** body scroll is locked while drawer is open

#### Scenario: Mobile sidebar closes

- **WHEN** viewport is less than 768px and sidebar drawer is open
- **THEN** clicking the backdrop overlay closes the drawer
- **THEN** pressing Escape key closes the drawer

### Requirement: Theme toggle (light/dark)

The system SHALL provide a theme toggle to switch between light and dark modes.

- The theme toggle button SHALL be located in the header area, next to the user avatar
- The toggle SHALL use a sun/moon icon to indicate current mode
- Toggling the theme SHALL add/remove the `dark` class on the `<html>` element
- The theme preference SHALL persist in localStorage under key `theme`
- On first visit, the theme SHALL default to the user's OS preference (`prefers-color-scheme`)
- A script SHALL run synchronously in `<head>` to apply the theme before first paint to prevent FOUC
- CSS variables SHALL be defined in `globals.css` for both `:root` (light) and `.dark` (dark) variants
- All existing components SHALL use Tailwind `dark:` variants or CSS variables to respect the theme

#### Scenario: Toggle theme

- **WHEN** user clicks the theme toggle button
- **THEN** the `dark` class is added/removed from `<html>`
- **THEN** the icon changes between sun and moon

#### Scenario: Theme persists across reload

- **WHEN** user selects dark mode and reloads the page
- **THEN** the page renders in dark mode (no FOUC)

#### Scenario: Default theme from OS preference

- **WHEN** a new user visits with OS set to dark mode
- **THEN** the page renders in dark mode

### Requirement: Layout component separation

The layout SHALL be composed of separate components under `src/components/layout/`.

- `src/components/layout/sidebar.tsx` — Server Component for sidebar structure
- `src/components/layout/sidebar-client.tsx` — Client Component for sidebar interactivity (collapse, mobile drawer)
- `src/components/layout/header.tsx` — Client Component extending UserHeader with theme toggle and sidebar toggle
- `src/components/layout/theme-toggle.tsx` — Client Component for theme switch button
- `src/components/layout/theme-script.tsx` — Inline script for FOUC prevention
- `src/components/layout/theme-provider.tsx` — Context provider for theme state
- `src/components/layout/app-layout.tsx` — Main layout wrapper composing sidebar + header + content

#### Scenario: Layout composition

- **WHEN** a page uses the app layout
- **THEN** it renders header at top, sidebar on left, and main content area
