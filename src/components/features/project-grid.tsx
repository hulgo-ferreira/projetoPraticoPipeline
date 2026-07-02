'use client';

import { useState } from 'react';
import type { Project } from '@/types/database';
import { ProjectCard } from './project-card';
import { SearchBar } from './search-bar';
import { EmptyState } from '@/components/ui/empty-state';

interface ProjectGridProps {
  projects: (Project & { taskCount?: number })[];
}

export function ProjectGrid({ projects }: ProjectGridProps) {
  const [search, setSearch] = useState('');

  const filtered = search
    ? projects.filter((p) => p.title.toLowerCase().includes(search.toLowerCase()))
    : projects;

  return (
    <div className="space-y-6">
      {projects.length > 0 && <SearchBar value={search} onChange={setSearch} />}
      {filtered.length === 0 ? (
        <EmptyState
          title="Nenhum projeto encontrado"
          description={
            projects.length === 0
              ? 'Crie seu primeiro projeto para começar.'
              : 'Nenhum projeto corresponde à sua busca.'
          }
          actionLabel="Criar primeiro projeto"
          actionHref="/projects/new"
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filtered.map((project) => (
            <ProjectCard key={project.id} project={project} taskCount={project.taskCount} />
          ))}
        </div>
      )}
    </div>
  );
}
