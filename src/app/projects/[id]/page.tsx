import { Suspense } from 'react';
import Link from 'next/link';
import { TaskItemSkeleton } from '@/components/ui/skeleton';
import { getProject, getProjectTasks } from '@/lib/api-client';
import type { Project, Task } from '@/types/database';
import { TaskList } from './task-list';
import { ProjectNotFound } from './not-found';

async function ProjectContent({ id }: { id: string }) {
  let project: Project;
  try {
    project = await getProject(id);
  } catch {
    return <ProjectNotFound />;
  }

  let tasks: Task[] = [];
  try {
    tasks = await getProjectTasks(id);
  } catch {
    /* empty */
  }

  return <TaskList project={project} initialTasks={tasks} />;
}

export default async function ProjectDetailPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  return (
    <div className="space-y-6">
      <Link
        href="/dashboard"
        className="inline-flex items-center text-sm text-gray-500 hover:text-gray-700"
      >
        <svg className="mr-1 h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
        </svg>
        Voltar
      </Link>
      <Suspense
        fallback={
          <div className="space-y-4">
            <div className="h-24 animate-pulse rounded-xl bg-gray-200" />
            <div className="space-y-3">
              {Array.from({ length: 3 }).map((_, i) => (
                <TaskItemSkeleton key={i} />
              ))}
            </div>
          </div>
        }
      >
        <ProjectContent id={id} />
      </Suspense>
    </div>
  );
}
