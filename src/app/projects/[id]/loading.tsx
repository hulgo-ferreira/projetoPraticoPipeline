import { TaskItemSkeleton } from '@/components/ui/skeleton';

export default function ProjectDetailLoading() {
  return (
    <div className="space-y-6">
      <div className="h-5 w-20 animate-pulse rounded bg-gray-200" />
      <div className="h-24 animate-pulse rounded-xl bg-gray-200" />
      <div className="flex gap-4">
        <div className="h-10 w-44 animate-pulse rounded-lg bg-gray-200" />
        <div className="h-10 w-44 animate-pulse rounded-lg bg-gray-200" />
      </div>
      <div className="space-y-3">
        {Array.from({ length: 3 }).map((_, i) => (
          <TaskItemSkeleton key={i} />
        ))}
      </div>
    </div>
  );
}
