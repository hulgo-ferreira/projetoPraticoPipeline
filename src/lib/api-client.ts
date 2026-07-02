const API_BASE = process.env.NEXT_PUBLIC_SITE_URL ?? 'http://localhost:3000';

async function apiFetch<T>(path: string, options?: RequestInit): Promise<T> {
  const url = typeof window === 'undefined' ? `${API_BASE}${path}` : path;
  const res = await fetch(url, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  });
  if (!res.ok) {
    const body = await res.json().catch(() => ({}));
    throw new Error(body.error ?? `API error: ${res.status}`);
  }
  if (res.status === 204) return undefined as T;
  return res.json();
}

export async function getProjects() {
  return apiFetch<import('@/types/database').Project[]>('/api/v1/projects', {
    next: { tags: ['projects'] },
  });
}

export async function getProject(id: string) {
  return apiFetch<import('@/types/database').Project>(`/api/v1/projects/${id}`, {
    next: { tags: [`project-${id}`] },
  });
}

export async function createProject(data: import('@/types/database').CreateProjectInput) {
  return apiFetch<import('@/types/database').Project>('/api/v1/projects', {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateProject(
  id: string,
  data: import('@/types/database').UpdateProjectInput
) {
  return apiFetch<import('@/types/database').Project>(`/api/v1/projects/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function getProjectTasks(projectId: string) {
  return apiFetch<import('@/types/database').Task[]>(`/api/v1/projects/${projectId}/tasks`, {
    next: { tags: [`tasks-${projectId}`] },
  });
}

export async function createTask(data: import('@/types/database').CreateTaskInput) {
  return apiFetch<import('@/types/database').Task>(`/api/v1/projects/${data.project_id}/tasks`, {
    method: 'POST',
    body: JSON.stringify(data),
  });
}

export async function updateTask(id: string, data: import('@/types/database').UpdateTaskInput) {
  return apiFetch<import('@/types/database').Task>(`/api/v1/tasks/${id}`, {
    method: 'PUT',
    body: JSON.stringify(data),
  });
}

export async function deleteTask(id: string) {
  return apiFetch<void>(`/api/v1/tasks/${id}`, {
    method: 'DELETE',
  });
}

export async function reorderTasks(projectId: string, tasks: { id: string; position: number }[]) {
  return apiFetch<void>(`/api/v1/projects/${projectId}/tasks/reorder`, {
    method: 'PATCH',
    body: JSON.stringify({ tasks }),
  });
}
