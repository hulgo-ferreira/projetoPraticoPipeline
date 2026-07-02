'use client';

import { useState } from 'react';
import { Input, Textarea } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { createProjectSchema } from '@/lib/validation/project';
import type { CreateProjectInput, UpdateProjectInput } from '@/types/database';

const COLOR_OPTIONS = [
  '#3B82F6',
  '#10B981',
  '#F59E0B',
  '#EF4444',
  '#8B5CF6',
  '#EC4899',
  '#06B6D4',
  '#F97316',
  '#6366F1',
  '#14B8A6',
];

interface ProjectFormProps {
  initialData?: { title: string; description: string; color: string };
  onSubmit: (data: CreateProjectInput | UpdateProjectInput) => Promise<void>;
  isSubmitting: boolean;
  apiError: string | null;
  mode: 'create' | 'edit';
}

export function ProjectForm({
  initialData,
  onSubmit,
  isSubmitting,
  apiError,
  mode,
}: ProjectFormProps) {
  const [title, setTitle] = useState(initialData?.title ?? '');
  const [description, setDescription] = useState(initialData?.description ?? '');
  const [color, setColor] = useState(initialData?.color ?? COLOR_OPTIONS[0]);
  const [errors, setErrors] = useState<Record<string, string>>({});

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrors({});

    const data = { title, description: description || undefined, color };
    const result =
      mode === 'create'
        ? createProjectSchema.safeParse(data)
        : createProjectSchema.partial().safeParse(data);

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

    await onSubmit(result.data as CreateProjectInput | UpdateProjectInput);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {apiError && <div className="rounded-lg bg-red-50 p-4 text-sm text-red-700">{apiError}</div>}

      <Input
        label="Título"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        error={errors.title}
        placeholder="Nome do projeto"
        required
      />

      <Textarea
        label="Descrição"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        error={errors.description}
        placeholder="Descrição opcional do projeto"
        rows={3}
      />

      <div className="space-y-2">
        <label className="block text-sm font-medium text-gray-700">Cor</label>
        <div className="flex flex-wrap gap-2">
          {COLOR_OPTIONS.map((c) => (
            <button
              key={c}
              type="button"
              onClick={() => setColor(c)}
              className={`h-8 w-8 rounded-full border-2 transition-transform ${
                color === c ? 'scale-110 border-gray-900' : 'border-transparent hover:scale-110'
              }`}
              style={{ backgroundColor: c }}
              title={c}
            />
          ))}
        </div>
      </div>

      <div className="flex justify-end gap-3">
        <Button type="submit" isLoading={isSubmitting}>
          {mode === 'create' ? 'Criar projeto' : 'Salvar alterações'}
        </Button>
      </div>
    </form>
  );
}
