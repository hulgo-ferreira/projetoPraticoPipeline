import Link from 'next/link';
import type { Project } from '@/types/database';
import { Button } from '@/components/ui/button';

interface ProjectHeaderProps {
  project: Project;
}

export function ProjectHeader({ project }: ProjectHeaderProps) {
  return (
    <div className="flex items-start justify-between rounded-xl bg-white p-6 shadow-sm">
      <div className="flex items-start gap-4">
        {project.color && (
          <div
            className="mt-1 h-5 w-5 flex-shrink-0 rounded-full"
            style={{ backgroundColor: project.color }}
          />
        )}
        <div>
          <h1 className="text-2xl font-bold text-gray-900">{project.title}</h1>
          {project.description && <p className="mt-1 text-gray-500">{project.description}</p>}
        </div>
      </div>
      <Link href={`/projects/${project.id}/edit`}>
        <Button variant="secondary" size="sm">
          Editar
        </Button>
      </Link>
    </div>
  );
}
