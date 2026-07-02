'use client';

import { useState, useCallback } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import type { Project, Task, CreateTaskInput, UpdateTaskInput } from '@/types/database';
import { ProjectHeader } from '@/components/features/project-header';
import { TaskFilters } from '@/components/features/task-filters';
import { TaskItem } from '@/components/features/task-item';
import { TaskModal } from '@/components/features/task-modal';
import { DeleteConfirmDialog } from '@/components/features/delete-confirm-dialog';
import { EmptyState } from '@/components/ui/empty-state';
import { Button } from '@/components/ui/button';
import { updateTask, deleteTask, reorderTasks, createTask } from '@/lib/api-client';

interface TaskListProps {
  project: Project;
  initialTasks: Task[];
}

export function TaskList({ project, initialTasks }: TaskListProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [statusFilter, setStatusFilter] = useState('');
  const [priorityFilter, setPriorityFilter] = useState('');
  const [editingTask, setEditingTask] = useState<Task | null>(null);
  const [deletingTask, setDeletingTask] = useState<Task | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const showCreateModal = searchParams.get('createTask') === 'true';
  const showEditModal = !!searchParams.get('editTask');

  const filteredTasks = tasks.filter((t) => {
    if (statusFilter && t.status !== statusFilter) return false;
    if (priorityFilter && t.priority !== priorityFilter) return false;
    return true;
  });

  const updateSearchParam = useCallback(
    (key: string, value: string | null) => {
      const params = new URLSearchParams(searchParams.toString());
      if (value) {
        params.set(key, value);
      } else {
        params.delete(key);
      }
      router.replace(`/projects/${project.id}?${params.toString()}`, { scroll: false });
    },
    [router, searchParams, project.id]
  );

  const handleTaskToggle = async (task: Task) => {
    const newStatus = task.status === 'done' ? 'todo' : 'done';
    setTasks((prev) =>
      prev.map((t) => (t.id === task.id ? { ...t, status: newStatus as Task['status'] } : t))
    );
    try {
      await updateTask(task.id, { status: newStatus as Task['status'] });
      router.refresh();
    } catch {
      setTasks((prev) => prev.map((t) => (t.id === task.id ? { ...t, status: task.status } : t)));
    }
  };

  const handleCreateTask = async (data: CreateTaskInput | UpdateTaskInput) => {
    setIsSubmitting(true);
    try {
      const newTask = await createTask(data as CreateTaskInput);
      setTasks((prev) => [...prev, newTask]);
      updateSearchParam('createTask', null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleEditTask = async (data: CreateTaskInput | UpdateTaskInput) => {
    if (!editingTask) return;
    setIsSubmitting(true);
    try {
      const updated = await updateTask(editingTask.id, data as UpdateTaskInput);
      setTasks((prev) => prev.map((t) => (t.id === editingTask.id ? { ...t, ...updated } : t)));
      setEditingTask(null);
      updateSearchParam('editTask', null);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleDeleteConfirm = async () => {
    if (!deletingTask) return;
    setIsDeleting(true);
    try {
      await deleteTask(deletingTask.id);
      setTasks((prev) => prev.filter((t) => t.id !== deletingTask.id));
      setDeletingTask(null);
    } finally {
      setIsDeleting(false);
    }
  };

  const handleReorder = async (taskId: string, direction: 'up' | 'down') => {
    const sorted = [...tasks].sort((a, b) => a.position - b.position);
    const idx = sorted.findIndex((t) => t.id === taskId);
    if (idx === -1) return;
    const swapIdx = direction === 'up' ? idx - 1 : idx + 1;
    if (swapIdx < 0 || swapIdx >= sorted.length) return;

    const newTasks = [...sorted];
    [newTasks[idx], newTasks[swapIdx]] = [newTasks[swapIdx], newTasks[idx]];
    const updatedPositions = newTasks.map((t, i) => ({ ...t, position: i }));
    setTasks(updatedPositions);

    try {
      const reorderPayload = updatedPositions.map((t) => ({ id: t.id, position: t.position }));
      await reorderTasks(project.id, reorderPayload);
    } catch {
      setTasks(tasks);
    }
  };

  return (
    <div className="space-y-6">
      <ProjectHeader project={project} />

      <div className="flex items-center justify-between">
        <TaskFilters
          statusFilter={statusFilter}
          priorityFilter={priorityFilter}
          onStatusChange={setStatusFilter}
          onPriorityChange={setPriorityFilter}
        />
        <Button onClick={() => updateSearchParam('createTask', 'true')}>Nova tarefa</Button>
      </div>

      {filteredTasks.length === 0 ? (
        <EmptyState
          title="Nenhuma tarefa encontrada"
          description={
            tasks.length === 0
              ? 'Crie sua primeira tarefa para começar.'
              : 'Nenhuma tarefa corresponde aos filtros selecionados.'
          }
          actionLabel={tasks.length === 0 ? 'Criar primeira tarefa' : undefined}
          onAction={tasks.length === 0 ? () => updateSearchParam('createTask', 'true') : undefined}
        />
      ) : (
        <div className="space-y-3">
          {filteredTasks
            .sort((a, b) => a.position - b.position)
            .map((task, idx, arr) => (
              <TaskItem
                key={task.id}
                task={task}
                onToggle={() => handleTaskToggle(task)}
                onEdit={() => {
                  setEditingTask(task);
                  updateSearchParam('editTask', task.id);
                }}
                onDelete={() => setDeletingTask(task)}
                onMoveUp={idx > 0 ? () => handleReorder(task.id, 'up') : null}
                onMoveDown={idx < arr.length - 1 ? () => handleReorder(task.id, 'down') : null}
              />
            ))}
        </div>
      )}

      <TaskModal
        open={showCreateModal}
        onClose={() => updateSearchParam('createTask', null)}
        projectId={project.id}
        onSubmit={handleCreateTask}
        isSubmitting={isSubmitting}
      />

      <TaskModal
        open={showEditModal}
        onClose={() => {
          setEditingTask(null);
          updateSearchParam('editTask', null);
        }}
        projectId={project.id}
        task={editingTask}
        onSubmit={handleEditTask}
        isSubmitting={isSubmitting}
      />

      <DeleteConfirmDialog
        open={!!deletingTask}
        onClose={() => setDeletingTask(null)}
        onConfirm={handleDeleteConfirm}
        isDeleting={isDeleting}
      />
    </div>
  );
}
