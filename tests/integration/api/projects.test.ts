import { describe, it, expect, vi, beforeEach } from 'vitest';

import { ApiError } from '@/lib/api/errors';

const mockRequireAuth = vi.fn();
const mockFindAll = vi.fn();
const mockFindById = vi.fn();
const mockCreate = vi.fn();
const mockUpdate = vi.fn();
const mockRemove = vi.fn();

vi.mock('@/lib/api/auth', () => ({
  requireAuth: mockRequireAuth,
}));

vi.mock('@/lib/db/projects', () => ({
  findAll: mockFindAll,
  findById: mockFindById,
  create: mockCreate,
  update: mockUpdate,
  remove: mockRemove,
}));

async function readBody(response: Response): Promise<unknown> {
  if (response.status === 204) return null;
  return response.json();
}

describe('GET /api/v1/projects', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns projects list for authenticated user', async () => {
    const fakeProjects = [{ id: '1', title: 'Project A', user_id: 'user_123' }];
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindAll.mockResolvedValue(fakeProjects);

    const { GET } = await import('@/app/api/v1/projects/route');
    const response = await GET();
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: fakeProjects });
    expect(mockFindAll).toHaveBeenCalledWith('user_123');
  });

  it('returns empty array when no projects', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindAll.mockResolvedValue([]);

    const { GET } = await import('@/app/api/v1/projects/route');
    const response = await GET();
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: [] });
  });

  it('returns 401 when not authenticated', async () => {
    mockRequireAuth.mockRejectedValue(
      new ApiError(401, 'auth_error', 'Authentication required')
    );

    const { GET } = await import('@/app/api/v1/projects/route');
    const response = await GET();

    expect(response.status).toBe(401);
  });
});

describe('POST /api/v1/projects', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('creates a project and returns 201', async () => {
    const createdProject = { id: '1', title: 'New Project', user_id: 'user_123' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockCreate.mockResolvedValue(createdProject);

    const { POST } = await import('@/app/api/v1/projects/route');
    const request = new Request('http://localhost/api/v1/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'New Project' }),
    });
    const response = await POST(request);
    const body = await readBody(response);

    expect(response.status).toBe(201);
    expect(response.headers.get('Location')).toBe('/api/v1/projects/1');
    expect(body).toEqual({ data: createdProject });
    expect(mockCreate).toHaveBeenCalledWith({ title: 'New Project' }, 'user_123');
  });

  it('returns 422 for missing title', async () => {
    mockRequireAuth.mockResolvedValue('user_123');

    const { POST } = await import('@/app/api/v1/projects/route');
    const request = new Request('http://localhost/api/v1/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({}),
    });
    const response = await POST(request);
    const body = await readBody(response);

    expect(response.status).toBe(422);
    expect(body).toHaveProperty('error.type', 'validation_error');
  });

  it('returns 401 when not authenticated', async () => {
    mockRequireAuth.mockRejectedValue(
      new ApiError(401, 'auth_error', 'Authentication required')
    );

    const { POST } = await import('@/app/api/v1/projects/route');
    const request = new Request('http://localhost/api/v1/projects', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Test' }),
    });
    const response = await POST(request);

    expect(response.status).toBe(401);
  });
});

describe('GET /api/v1/projects/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns project when found', async () => {
    const project = { id: '1', title: 'Project', user_id: 'user_123' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindById.mockResolvedValue(project);

    const { GET } = await import('@/app/api/v1/projects/[id]/route');
    const response = await GET(new Request('http://localhost/api/v1/projects/1'), {
      params: { id: '1' },
    });
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: project });
  });

  it('returns 404 when project not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindById.mockResolvedValue(null);

    const { GET } = await import('@/app/api/v1/projects/[id]/route');
    const response = await GET(new Request('http://localhost/api/v1/projects/1'), {
      params: { id: '1' },
    });

    expect(response.status).toBe(404);
  });
});

describe('PUT /api/v1/projects/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('updates project and returns updated data', async () => {
    const existing = { id: '1', title: 'Old', user_id: 'user_123' };
    const updated = { ...existing, title: 'Updated' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindById.mockResolvedValue(existing);
    mockUpdate.mockResolvedValue(updated);

    const { PUT } = await import('@/app/api/v1/projects/[id]/route');
    const request = new Request('http://localhost/api/v1/projects/1', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Updated' }),
    });
    const response = await PUT(request, { params: { id: '1' } });
    const body = await readBody(response);

    expect(response.status).toBe(200);
    expect(body).toEqual({ data: updated });
  });

  it('returns 404 when project not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindById.mockResolvedValue(null);

    const { PUT } = await import('@/app/api/v1/projects/[id]/route');
    const request = new Request('http://localhost/api/v1/projects/1', {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ title: 'Updated' }),
    });
    const response = await PUT(request, { params: { id: '1' } });

    expect(response.status).toBe(404);
  });
});

describe('DELETE /api/v1/projects/[id]', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('deletes project and returns 204', async () => {
    const project = { id: '1', title: 'Project', user_id: 'user_123' };
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindById.mockResolvedValue(project);
    mockRemove.mockResolvedValue(undefined);

    const { DELETE } = await import('@/app/api/v1/projects/[id]/route');
    const response = await DELETE(new Request('http://localhost/api/v1/projects/1'), {
      params: { id: '1' },
    });

    expect(response.status).toBe(204);
    expect(mockRemove).toHaveBeenCalledWith('1', 'user_123');
  });

  it('returns 404 when project not found', async () => {
    mockRequireAuth.mockResolvedValue('user_123');
    mockFindById.mockResolvedValue(null);

    const { DELETE } = await import('@/app/api/v1/projects/[id]/route');
    const response = await DELETE(new Request('http://localhost/api/v1/projects/1'), {
      params: { id: '1' },
    });

    expect(response.status).toBe(404);
  });
});
