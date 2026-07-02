import { Suspense } from 'react';
import Link from 'next/link';
import { Button } from '@/components/ui/button';
import { CardSkeleton } from '@/components/ui/skeleton';
//trocou esse import
// import { getProjects } from '@/lib/api-client';
//para esses dois import { findAll } e { requireAuth }
import { findAll } from '@/lib/db/projects';
import { requireAuth } from '@/lib/api/auth';
import { ProjectGrid } from '@/components/features/project-grid';
import { ErrorState } from '@/components/ui/error-state';

//foi adicionado esse export para forçar a renderização dinâmica da página
export const dynamic = 'force-dynamic';

//Trocou esse script
// async function ProjectsList() {
//   try {
//     const projects = await getProjects();
//     return <ProjectGrid projects={projects} />;
//   } catch {
//     return (
//       <ErrorState
//         title="Erro ao carregar projetos"
//         message="Não foi possível carregar sua lista de projetos."
//       />
//     );
//   }
// }

//Para esse script
async function ProjectsList() {
  try {
    const userId = await requireAuth();
    const projects = await findAll(userId);
    return <ProjectGrid projects={projects} />;
  } catch (error){
    console.error('Erro ao buscar projetos:', error);
    return (
      <ErrorState
        title="Erro ao carregar projetos"
        message="Não foi possível carregar sua lista de projetos."
      />
    );
  }
}

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Meus Projetos</h1>
        <Link href="/projects/new">
          <Button>Novo Projeto</Button>
        </Link>
      </div>
      <Suspense
        fallback={
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 3 }).map((_, i) => (
              <CardSkeleton key={i} />
            ))}
          </div>
        }
      >
        <ProjectsList />
      </Suspense>
    </div>
  );
}
