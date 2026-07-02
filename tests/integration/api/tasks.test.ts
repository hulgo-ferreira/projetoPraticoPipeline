import { describe, it, expect, vi, beforeEach } from 'vitest';

const PROJ_UUID = '00000000-0000-4000-8000-000000000001';
const TASK_UUID_1 = '00000000-0000-4000-8000-000000000011';
const TASK_UUID_2 = '00000000-0000-4000-8000-000000000012';

const mockRequireAuth = vi.fn();
const mockFindAllTasks = vi.fn();
const mockFindTaskById = vi.fn();
const mockCreateTask = vi.fn();
const mockUpdateTask = vi.fn();
const mockRemoveTask = vi.fn();
const mockReorderTasks = vi.fn();
const mockFindProject = vi.fn();

vi.mock('@/lib/api/auth', () => ({
  requireAuth: mockRequireAuth,
}));

vi.mock('@/lib/db/tasks', () => ({
  findAll: mockFindAllTasks,
  findById: mockFindTaskById,
  create: mockCreateTask,
  update: mockUpdateTask,
  remove: mockRemoveTask,
  reorder: mockReorderTasks,
}));

vi.mock('@/lib/db/projects', () => ({
  findById: mockFindProject,
}));

async function readBody(response: Response): Promise<unknown> {
  if (response.status === 204) return null;
  return response.json();
}

describe('GET /api/v1/projects/[id]/tasks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns tasks for owned project', async () => {
    const tasks = [{ id: TASK_UUID_1, title: 'Task A', project_id: PROJ_UUID, user_id: 'user_123' }];
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue({ id: PROJ_UUID, user_id: 'user_123' });
    mockFindAllTasks.mockResolvedValue(tasks);

    const { GET } = await import('@/app/api/v1/projects/[id]/tasks/route');
    const response = await GET(new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks`), {
      params: { id: PROJ_UUID },
    });
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: tasks });
  });

  it('returns 404 when project not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue(null);

    const { GET } = await import('@/app/api/v1/projects/[id]/tasks/route');
    const response = await GET(new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks`), {
      params: { id: PROJ_UUID },
    });

    expect(response.status).toBe(404);
  });
});

describe('POST /api/v1/projects/[id]/tasks', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates task and returns 201', async () => {
    const createdTask = { id: TASK_UUID_1, title: 'New Task', project_id: PROJ_UUID, user_id: 'user_123' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue({ id: PROJ_UUID, user_id: 'user_123' });
    mockCreateTask.mockResolvedValue(createdTask);

    const { POST } = await import('@/app/api/v1/projects/[id]/tasks/route');
    const request = new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New Task' }),
    });
    const response = await POST(request, { params: { id: PROJ_UUID } });
    const body = await readBody(response);

    expect(response.status).toBe(201);
    expect(response.headers.get('Location')).toBe(`/api/v1/tasks/${TASK_UUID_1}`);
    expect(body).toEqual({ data: createdTask });
  });

  it('returns 404 when project not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue(null);

    const { POST } = await import('@/app/api/v1/projects/[id]/tasks/route');
    const request = new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Task' }),
    });
    const response = await POST(request, { params: { id: PROJ_UUID } });

    expect(response.status).toBe(404);
  });

  it('returns 422 for missing title', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue({ id: PROJ_UUID, user_id: 'user_123' });

    const { POST } = await import('@/app/api/v1/projects/[id]/tasks/route');
    const request = new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    const response = await POST(request, { params: { id: PROJ_UUID } });

    expect(response.status).toBe(422);
  });
});

describe('GET /api/v1/tasks/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns task when found', async () => {
    const task = { id: '1', title: 'Task', user_id: 'user_123' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindTaskById.mockResolvedValue(task);

    const { GET } = await import('@/app/api/v1/tasks/[id]/route');
    const response = await GET(new Request('http://localhost/api/v1/tasks/1'), {
      params: { id: '1' },
    });
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: task });
  });

  it('returns 404 when task not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindTaskById.mockResolvedValue(null);

    const { GET } = await import('@/app/api/v1/tasks/[id]/route');
    const response = await GET(new Request('http://localhost/api/v1/tasks/1'), {
      params: { id: '1' },
    });

    expect(response.status).toBe(404);
  });
});

describe('PUT /api/v1/tasks/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('updates task and returns updated data', async () => {
    const existing = { id: '1', title: 'Old', status: 'todo', user_id: 'user_123' };
    const updated = { ...existing, status: 'done' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindTaskById.mockResolvedValue(existing);
    mockUpdateTask.mockResolvedValue(updated);

    const { PUT } = await import('@/app/api/v1/tasks/[id]/route');
    const request = new Request('http://localhost/api/v1/tasks/1', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'done' }),
    });
    const response = await PUT(request, { params: { id: '1' } });
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: updated });
  });

  it('returns 404 when task not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindTaskById.mockResolvedValue(null);

    const { PUT } = await import('@/app/api/v1/tasks/[id]/route');
    const request = new Request('http://localhost/api/v1/tasks/1', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ status: 'done' }),
    });
    const response = await PUT(request, { params: { id: '1' } });

    expect(response.status).toBe(404);
  });
});

describe('DELETE /api/v1/tasks/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deletes task and returns 204', async () => {
    const task = { id: '1', title: 'Task', user_id: 'user_123' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindTaskById.mockResolvedValue(task);
    mockRemoveTask.mockResolvedValue(undefined);

    const { DELETE } = await import('@/app/api/v1/tasks/[id]/route');
    const response = await DELETE(new Request('http://localhost/api/v1/tasks/1'), {
      params: { id: '1' },
    });

    expect(response.status).toBe(204);
    expect(mockRemoveTask).toHaveBeenCalledWith('1', 'user_123');
  });

  it('returns 404 when task not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindTaskById.mockResolvedValue(null);

    const { DELETE } = await import('@/app/api/v1/tasks/[id]/route');
    const response = await DELETE(new Request('http://localhost/api/v1/tasks/1'), {
      params: { id: '1' },
    });

    expect(response.status).toBe(404);
  });
});

describe('PATCH /api/v1/projects/[id]/tasks/reorder', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('reorders tasks and returns success', async () => {
    const reorderBody = {
      tasks: [
        { id: TASK_UUID_1, position: 2 },
        { id: TASK_UUID_2, position: 1 },
      ],
    };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue({ id: PROJ_UUID, user_id: 'user_123' });
    mockReorderTasks.mockResolvedValue(undefined);

    const { PATCH } = await import('@/app/api/v1/projects/[id]/tasks/reorder/route');
    const request = new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks/reorder`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(reorderBody),
    });
    const response = await PATCH(request, { params: { id: PROJ_UUID } });
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: { success: true } });
    expect(mockReorderTasks).toHaveBeenCalledWith(PROJ_UUID, reorderBody.tasks, 'user_123');
  });

  it('returns 404 when project not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindProject.mockResolvedValue(null);

    const { PATCH } = await import('@/app/api/v1/projects/[id]/tasks/reorder/route');
    const request = new Request(`http://localhost/api/v1/projects/${PROJ_UUID}/tasks/reorder`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ tasks: [] }),
    });
    const response = await PATCH(request, { params: { id: PROJ_UUID } });

    expect(response.status).toBe(404);
  });
});
