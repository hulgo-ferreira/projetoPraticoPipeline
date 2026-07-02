'use client';

import { Select } from '@/components/ui/select';

interface TaskFiltersProps {
  statusFilter: string;
  priorityFilter: string;
  onStatusChange: (value: string) => void;
  onPriorityChange: (value: string) => void;
}

const statusOptions = [
  { value: 'todo', label: 'A fazer' },
  { value: 'doing', label: 'Em andamento' },
  { value: 'done', label: 'Concluído' },
];

const priorityOptions = [
  { value: 'low', label: 'Baixa' },
  { value: 'medium', label: 'Média' },
  { value: 'high', label: 'Alta' },
];

export function TaskFilters({
  statusFilter,
  priorityFilter,
  onStatusChange,
  onPriorityChange,
}: TaskFiltersProps) {
  return (
    <div className="flex gap-4">
      <Select
        value={statusFilter}
        onChange={(e) => onStatusChange(e.target.value)}
        placeholder="Todos os status"
        options={statusOptions}
        className="w-44"
      />
      <Select
        value={priorityFilter}
        onChange={(e) => onPriorityChange(e.target.value)}
        placeholder="Todas as prioridades"
        options={priorityOptions}
        className="w-44"
      />
    </div>
  );
}
