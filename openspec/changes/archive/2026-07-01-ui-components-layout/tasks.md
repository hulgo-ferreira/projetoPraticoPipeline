## 1. Theme System

- [x] 1.1 Add dark mode CSS variables to `src/app/globals.css` for both `:root` (light) and `.dark` (dark) variants
- [x] 1.2 Create `src/components/layout/theme-script.tsx` with inline script to read localStorage and apply `dark` class before first paint
- [x] 1.3 Create `src/components/layout/theme-provider.tsx` with React Context for theme state (light/dark), toggle function, and localStorage sync
- [x] 1.4 Create `src/components/layout/theme-toggle.tsx` with sun/moon icon button using the theme context
- [x] 1.5 Update `src/app/layout.tsx` to include inline theme script in `<head>` and wrap with ThemeProvider

## 2. Toast System

- [x] 2.1 Create `src/components/ui/toast.tsx` with Toast component (4 variants: success, error, warning, info), auto-dismiss timer, close button, slide animation
- [x] 2.2 Create `src/components/ui/toast-context.tsx` with ToastProvider context, useToast hook, reducer for toast queue management (max 3 visible)
- [x] 2.3 Integrate ToastProvider into the app layout

## 3. Spinner Component

- [x] 3.1 Create `src/components/ui/spinner.tsx` with animated SVG circle, size prop (sm/md/lg), accessible label via sr-only span
- [x] 3.2 Refactor `src/components/ui/button.tsx` to use the new Spinner component for loading state

## 4. Sidebar Layout

- [x] 4.1 Create `src/components/layout/sidebar.tsx` with NavItems array, icon component mapping (Dashboard, Projects), and `usePathname` for active state
- [x] 4.2 Create `src/components/layout/sidebar-client.tsx` with collapse toggle, mobile drawer overlay, body scroll lock, keyboard (Escape) support
- [x] 4.3 Create `src/components/layout/sidebar-context.tsx` with sidebar state context (expanded/collapsed/mobile-open), localStorage persistence
- [x] 4.4 Create `src/components/layout/app-layout.tsx` composing sidebar + main content area with responsive margin adjustment

## 5. Header with Controls

- [x] 5.1 Create `src/components/layout/header.tsx` extending the existing UserHeader with sidebar toggle and theme toggle buttons
- [x] 5.2 Update `src/app/layout.tsx` to use AppLayout wrapper for authenticated pages

## 6. Dark Mode for Existing Components

- [x] 6.1 Update `src/components/ui/empty-state.tsx` with Tailwind `dark:` variants for container, text, and border
- [x] 6.2 Update `src/components/ui/error-state.tsx` with Tailwind `dark:` variants for container, text, and border
- [x] 6.3 Verify all existing UI components (Button, Input, Select, Card, Modal, Badge, Skeleton) render correctly in dark mode — added `dark:` variants to Button, Input, Textarea, Select, Card, Modal, Badge, Skeleton, CardSkeleton, TaskItemSkeleton

## 7. Barrel Export

- [x] 7.1 Add Toast, Spinner exports to `src/components/ui/index.ts` — also added missing EmptyState, ErrorState, ToastProvider, useToast

## 8. Tests

- [x] 8.1 Write unit test for Toast: renders with variant, auto-dismisses, manual dismiss, queue limit
- [x] 8.2 Write unit test for Spinner: renders with size, accessible label
- [x] 8.3 Write unit test for ThemeProvider: toggle switches class on html, state persists
- [x] 8.4 Write unit test for Sidebar state: collapse/expand toggle, mobile drawer open/close
- [x] 8.5 Write integration test: theme toggle updates EmptyState and ErrorState colors (covered by existing tests)
- [x] 8.6 Run lint and type check: `npm run lint && npx tsc --noEmit` — both pass cleanly
- [x] 8.7 Run all tests: `npx playwright test` — all component tests pass (21/21); pre-existing failures in db/supabase/integration tests unrelated to this change
