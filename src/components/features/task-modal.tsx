'use client';

import { useState, useEffect } from 'react';
import { Modal } from '@/components/ui/modal';
import { Input, Textarea } from '@/components/ui/input';
import { Select } from '@/components/ui/select';
import { Button } from '@/components/ui/button';
import { createTaskSchema, updateTaskSchema } from '@/lib/validation/task';
import type { Task, CreateTaskInput, UpdateTaskInput } from '@/types/database';

interface TaskModalProps {
  open: boolean;
  onClose: () => void;
  projectId: string;
  task?: Task | null;
  onSubmit: (data: CreateTaskInput | UpdateTaskInput) => Promise<void>;
  isSubmitting: boolean;
}

const priorityOptions = [
  { value: 'low', label: 'Baixa' },
  { value: 'medium', label: 'Média' },
  { value: 'high', label: 'Alta' },
];

export function TaskModal({
  open,
  onClose,
  projectId,
  task,
  onSubmit,
  isSubmitting,
}: TaskModalProps) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [priority, setPriority] = useState('medium');
  const [dueDate, setDueDate] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [apiError, setApiError] = useState<string | null>(null);

  useEffect(() => {
    if (open) {
      if (task) {
        setTitle(task.title);
        setDescription(task.description ?? '');
        setPriority(task.priority);
        setDueDate(task.due_date ? task.due_date.slice(0, 10) : '');
      } else {
        setTitle('');
        setDescription('');
        setPriority('medium');
        setDueDate('');
      }
      setErrors({});
      setApiError(null);
    }
  }, [open, task]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});
    setApiError(null);

    const data: Record<string, unknown> = {
      project_id: projectId,
      title,
      description: description || undefined,
      priority,
      due_date: dueDate ? new Date(dueDate).toISOString() : undefined,
    };

    const schema = task ? updateTaskSchema : createTaskSchema;
    const result = schema.safeParse(data);

    if (!result.success) {
      const fieldErrors: Record<string, string> = {};
      for (const issue of result.error.issues) {
        const field = issue.path[0] as string;
        if (!fieldErrors[field]) {
          fieldErrors[field] = issue.message;
        }
      }
      setErrors(fieldErrors);
      return;
    }

    try {
      await onSubmit(result.data as CreateTaskInput | UpdateTaskInput);
    } catch {
      setApiError('Erro ao salvar tarefa. Tente novamente.');
    }
  };

  return (
    <Modal open={open} onClose={onClose} title={task ? 'Editar tarefa' : 'Nova tarefa'}>
      <form onSubmit={handleSubmit} className="space-y-4">
        {apiError && (
          <div className="rounded-lg bg-red-50 p-3 text-sm text-red-700">{apiError}</div>
        )}

        <Input
          label="Título"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={errors.title}
          placeholder="Título da tarefa"
          required
        />

        <Textarea
          label="Descrição"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          error={errors.description}
          placeholder="Descrição opcional"
          rows={2}
        />

        <Select
          label="Prioridade"
          value={priority}
          onChange={(e) => setPriority(e.target.value)}
          options={priorityOptions}
          error={errors.priority}
        />

        <Input
          label="Data de vencimento"
          type="date"
          value={dueDate}
          onChange={(e) => setDueDate(e.target.value)}
          error={errors.due_date}
        />

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="secondary" onClick={onClose}>
            Cancelar
          </Button>
          <Button type="submit" isLoading={isSubmitting}>
            {task ? 'Salvar' : 'Criar tarefa'}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
