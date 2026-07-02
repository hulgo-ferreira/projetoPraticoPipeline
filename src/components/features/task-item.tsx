'use client';

import type { Task, Priority } from '@/types/database';
import { Badge } from '@/components/ui/badge';

interface TaskItemProps {
  task: Task;
  onToggle: () => void;
  onEdit: () => void;
  onDelete: () => void;
  onMoveUp: (() => void) | null;
  onMoveDown: (() => void) | null;
}

const priorityConfig: Record<Priority, { label: string; variant: 'danger' | 'warning' | 'info' }> =
  {
    high: { label: 'Alta', variant: 'danger' },
    medium: { label: 'Média', variant: 'warning' },
    low: { label: 'Baixa', variant: 'info' },
  };

const statusLabels: Record<string, string> = {
  todo: 'A fazer',
  doing: 'Em andamento',
  done: 'Concluído',
};

export function TaskItem({
  task,
  onToggle,
  onEdit,
  onDelete,
  onMoveUp,
  onMoveDown,
}: TaskItemProps) {
  const priority = priorityConfig[task.priority];
  const isDone = task.status === 'done';

  return (
    <div
      className={`flex items-center gap-4 rounded-lg border bg-white p-4 transition-colors ${isDone ? 'border-green-200 bg-green-50' : 'border-gray-200'}`}
    >
      <button
        onClick={onToggle}
        className={`flex h-5 w-5 flex-shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
          isDone
            ? 'border-green-500 bg-green-500 text-white'
            : 'border-gray-300 hover:border-blue-500'
        }`}
        title={isDone ? 'Reabrir tarefa' : 'Concluir tarefa'}
      >
        {isDone && (
          <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
          </svg>
        )}
      </button>

      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span
            className={`text-sm font-medium ${isDone ? 'text-gray-400 line-through' : 'text-gray-900'}`}
          >
            {task.title}
          </span>
          <Badge variant={isDone ? 'success' : 'default'}>{statusLabels[task.status]}</Badge>
          <Badge variant={priority.variant}>{priority.label}</Badge>
        </div>
        {task.due_date && (
          <p className="mt-0.5 text-xs text-gray-400">
            Vence em {new Date(task.due_date).toLocaleDateString('pt-BR')}
          </p>
        )}
      </div>

      <div className="flex items-center gap-1">
        <button
          onClick={() => onEdit()}
          className="rounded p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600"
          title="Editar"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
            />
          </svg>
        </button>
        <button
          onClick={onDelete}
          className="rounded p-1 text-gray-400 hover:bg-red-50 hover:text-red-600"
          title="Excluir"
        >
          <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
            />
          </svg>
        </button>
        <div className="ml-1 flex flex-col gap-0.5">
          <button
            onClick={() => onMoveUp?.()}
            disabled={!onMoveUp}
            className="rounded p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 disabled:opacity-30"
            title="Mover para cima"
          >
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 15l7-7 7 7"
              />
            </svg>
          </button>
          <button
            onClick={() => onMoveDown?.()}
            disabled={!onMoveDown}
            className="rounded p-0.5 text-gray-400 hover:bg-gray-100 hover:text-gray-600 disabled:opacity-30"
            title="Mover para baixo"
          >
            <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M19 9l-7 7-7-7"
              />
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
