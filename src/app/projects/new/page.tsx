'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ProjectForm } from '@/components/features/project-form';
import { createProject } from '@/lib/api-client';
import type { CreateProjectInput, UpdateProjectInput } from '@/types/database';

export default function CreateProjectPage() {
  const router = useRouter();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);

  const handleSubmit = async (data: CreateProjectInput | UpdateProjectInput) => {
    setIsSubmitting(true);
    setApiError(null);
    try {
      const project = await createProject(data as CreateProjectInput);
      router.push(`/projects/${project.id}`);
    } catch (err) {
      setApiError(err instanceof Error ? err.message : 'Erro ao criar projeto. Tente novamente.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href="/dashboard"
          className="mb-4 inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
        >
          <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeWidth={2}
              d="M15 19l-7-7 7-7"
            />
          </svg>
          Voltar
        </Link>
        <h1 className="text-2xl font-bold text-gray-900">Novo Projeto</h1>
        <p className="mt-1 text-sm text-gray-500">Preencha os dados para criar um novo projeto.</p>
      </div>
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <ProjectForm
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          apiError={apiError}
          mode="create"
        />
      </div>
    </div>
  );
}
