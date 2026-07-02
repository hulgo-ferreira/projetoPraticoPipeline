# Task Modals & Actions

## Purpose

Provide modal dialogs for creating and editing tasks within a project, plus inline task actions (complete, delete, reorder).

## Requirements

### Requirement: Create task modal
The system SHALL provide a modal dialog for creating tasks within a project. The modal SHALL be controlled via URL search parameter `?createTask=true`.

The modal SHALL contain:
- **Title** (text input, required)
- **Description** (textarea, optional)
- **Priority** (select: low, medium, high, default: medium)
- **Due date** (date input, optional)
- **Assignee** (text input, optional — Clerk user ID)

On success, the modal SHALL close, the task SHALL appear in the task list without a page refresh, and the URL search param SHALL be removed. On error, the modal SHALL display field-level validation errors.

#### Scenario: Create task modal opens via search param
- **WHEN** the URL contains `?createTask=true`
- **THEN** the create task modal SHALL be displayed

#### Scenario: Create task validates required fields
- **WHEN** the user submits without a title
- **THEN** the form SHALL display "Título é obrigatório"

#### Scenario: Create task succeeds and closes modal
- **GIVEN** all required fields are filled
- **WHEN** the user submits
- **THEN** the task SHALL be created, modal closes, URL param removed, task appears in list

#### Scenario: Create task modal closes on cancel
- **WHEN** the user clicks "Cancelar" or the modal backdrop
- **THEN** the modal SHALL close and `?createTask=true` SHALL be removed from the URL

### Requirement: Edit task modal
The system SHALL provide a modal dialog for editing tasks within a project, controlled via URL search parameter `?editTask=<taskId>`.

The modal SHALL contain the same fields as the create modal, pre-filled with existing task data. On success, the modal closes and the task list updates. On error, field-level errors are displayed.

#### Scenario: Edit task modal opens via search param with task ID
- **WHEN** the URL contains `?editTask=<taskId>`
- **THEN** the edit task modal SHALL be displayed with the task's current data pre-filled

#### Scenario: Edit task saves changes
- **GIVEN** the user has modified the task title
- **WHEN** the user submits
- **THEN** the task SHALL be updated, modal closes, and the task list reflects the change

### Requirement: Task actions (complete, delete, reorder)
The system SHALL provide inline actions for each task:

- **Complete/Reopen toggle**: A button to toggle task status between `todo` and `done`. SHALL update optimistically.
- **Delete**: A button that opens a confirmation dialog "Tem certeza que deseja excluir esta tarefa?". On confirm, the task is deleted and removed from the list.
- **Reorder**: Up/down buttons that adjust the task's `position` value. Changes are persisted via API call.

#### Scenario: Toggle task status updates immediately
- **WHEN** the user clicks the complete/reopen button
- **THEN** the task status SHALL update optimistically in the UI and persist via API

#### Scenario: Delete task shows confirmation
- **WHEN** the user clicks the delete button
- **THEN** a confirmation dialog SHALL appear before deletion

#### Scenario: Cancel delete keeps task
- **GIVEN** the delete confirmation dialog is open
- **WHEN** the user clicks "Cancelar"
- **THEN** the dialog SHALL close and the task SHALL NOT be deleted

#### Scenario: Reorder up moves task position up
- **WHEN** the user clicks the up arrow on a task
- **THEN** the task's position SHALL decrease (move up) and be persisted via API

#### Scenario: Reorder down moves task position down
- **WHEN** the user clicks the down arrow on a task
- **THEN** the task's position SHALL increase (move down) and be persisted via API
