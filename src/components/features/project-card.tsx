import Link from 'next/link';
import type { Project } from '@/types/database';
import { Badge } from '@/components/ui/badge';

interface ProjectCardProps {
  project: Project;
  taskCount?: number;
}

export function ProjectCard({ project, taskCount }: ProjectCardProps) {
  const truncatedDescription = project.description
    ? project.description.length > 100
      ? project.description.slice(0, 100) + '...'
      : project.description
    : null;

  return (
    <Link href={`/projects/${project.id}`} className="block">
      <div className="group rounded-xl border border-gray-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md">
        <div className="mb-3 flex items-center gap-3">
          {project.color && (
            <div className="h-4 w-4 rounded-full" style={{ backgroundColor: project.color }} />
          )}
          <h3 className="font-semibold text-gray-900 group-hover:text-blue-600">{project.title}</h3>
        </div>
        {truncatedDescription && (
          <p className="mb-3 text-sm text-gray-500">{truncatedDescription}</p>
        )}
        {taskCount !== undefined && (
          <Badge variant="default">
            {taskCount} {taskCount === 1 ? 'tarefa' : 'tarefas'}
          </Badge>
        )}
      </div>
    </Link>
  );
}
