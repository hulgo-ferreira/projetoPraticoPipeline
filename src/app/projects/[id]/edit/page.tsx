'use client';

import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import { ProjectForm } from '@/components/features/project-form';
import { getProject, updateProject } from '@/lib/api-client';
import type { UpdateProjectInput } from '@/types/database';
import { ErrorState } from '@/components/ui/error-state';

export default function EditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const router = useRouter();
  const [id, setId] = useState<string | null>(null);
  const [initialData, setInitialData] = useState<{
    title: string;
    description: string;
    color: string;
  } | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [apiError, setApiError] = useState<string | null>(null);
  const [notFound, setNotFound] = useState(false);

  useEffect(() => {
    params.then(({ id: projectId }) => {
      setId(projectId);
      getProject(projectId)
        .then((project) => {
          setInitialData({
            title: project.title,
            description: project.description ?? '',
            color: project.color ?? '#3B82F6',
          });
        })
        .catch(() => setNotFound(true))
        .finally(() => setIsLoading(false));
    });
  }, [params]);

  const handleSubmit = async (data: UpdateProjectInput) => {
    if (!id) return;
    setIsSubmitting(true);
    setApiError(null);
    try {
      await updateProject(id, data);
      router.push(`/projects/${id}`);
    } catch (err) {
      setApiError(
        err instanceof Error ? err.message : 'Erro ao atualizar projeto. Tente novamente.'
      );
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isLoading) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="h-5 w-20 animate-pulse rounded bg-gray-200" />
        <div className="h-8 w-48 animate-pulse rounded bg-gray-200" />
        <div className="h-96 animate-pulse rounded-xl bg-gray-100" />
      </div>
    );
  }

  if (notFound) {
    return (
      <div className="mx-auto max-w-2xl">
        <ErrorState
          title="Projeto não encontrado"
          message="O projeto que você está tentando editar não existe ou foi removido."
        />
        <div className="mt-4 text-center">
          <Link href="/dashboard" className="text-sm text-blue-600 hover:text-blue-800">
            Voltar para o Dashboard
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <Link
          href={`/projects/${id}`}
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
        <h1 className="text-2xl font-bold text-gray-900">Editar Projeto</h1>
        <p className="mt-1 text-sm text-gray-500">Atualize os dados do seu projeto.</p>
      </div>
      <div className="rounded-xl bg-white p-6 shadow-sm">
        <ProjectForm
          initialData={initialData!}
          onSubmit={handleSubmit}
          isSubmitting={isSubmitting}
          apiError={apiError}
          mode="edit"
        />
      </div>
    </div>
  );
}
