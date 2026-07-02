import { describe, it, expect, vi, beforeEach } from 'vitest';
import { findAll, findById, create, update, remove, reorder } from '@/lib/db/tasks';

const mockFrom = vi.fn();

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => ({
    from: mockFrom,
  })),
}));

beforeEach(() => {
  vi.clearAllMocks();
  mockFrom.mockReturnValue({
    select: vi.fn().mockReturnThis(),
    insert: vi.fn().mockReturnThis(),
    update: vi.fn().mockReturnThis(),
    delete: vi.fn().mockReturnThis(),
    upsert: vi.fn().mockReturnThis(),
    eq: vi.fn().mockReturnThis(),
    order: vi.fn().mockReturnThis(),
    single: vi.fn().mockReturnThis(),
  });
});

describe('tasks DAL', () => {
  const userId = 'user_123';
  const projectId = 'proj_456';

  function mockChain(value: unknown) {
    const m = mockFrom();
    m.select.mockReturnThis();
    m.insert.mockReturnThis();
    m.update.mockReturnThis();
    m.delete.mockReturnThis();
    m.upsert.mockReturnThis();
    m.eq.mockReturnThis();
    m.order.mockReturnThis();
    m.single.mockReturnThis();
    m.select.mockResolvedValue(value);
    m.insert.mockResolvedValue(value);
    m.update.mockResolvedValue(value);
    m.delete.mockResolvedValue(value);
    m.upsert.mockResolvedValue(value);
    m.single.mockResolvedValue(value);
    m.eq.mockResolvedValue(value);
    m.order.mockResolvedValue(value);
  }

  describe('findAll', () => {
    it('returns tasks for project filtered by user', async () => {
      const fakeTasks = [{ id: '1', title: 'Task', project_id: projectId, user_id: userId }];
      const m = mockFrom();
      m.select.mockResolvedValue({ data: fakeTasks, error: null });

      const result = await findAll(projectId, userId);

      expect(result).toEqual(fakeTasks);
      expect(m.eq).toHaveBeenCalledWith('project_id', projectId);
      expect(m.eq).toHaveBeenCalledWith('user_id', userId);
    });
  });

  describe('findById', () => {
    it('returns a task when found and owned', async () => {
      const fakeTask = { id: '1', title: 'Task', user_id: userId };
      const m = mockFrom();
      m.select.mockReturnThis();
      m.eq.mockReturnThis();
      m.single.mockResolvedValue({ data: fakeTask, error: null });

      const result = await findById('1', userId);

      expect(result).toEqual(fakeTask);
    });

    it('returns null when task not found', async () => {
      const m = mockFrom();
      m.select.mockReturnThis();
      m.eq.mockReturnThis();
      m.single.mockResolvedValue({
        data: null,
        error: { code: 'PGRST116', message: '', details: '', hint: '' },
      });

      const result = await findById('1', userId);

      expect(result).toBeNull();
    });
  });

  describe('create', () => {
    it('creates a task with user_id', async () => {
      const input = { title: 'New Task', project_id: projectId };
      const created = { id: '1', ...input, user_id: userId };
      const m = mockFrom();
      m.insert.mockReturnThis();
      m.select.mockReturnThis();
      m.single.mockResolvedValue({ data: created, error: null });

      const result = await create(input, userId);

      expect(result).toEqual(created);
      expect(m.insert).toHaveBeenCalledWith({ ...input, user_id: userId });
    });
  });

  describe('update', () => {
    it('updates a task scoped to user', async () => {
      const input = { title: 'Updated' };
      const updated = { id: '1', title: 'Updated', user_id: userId };
      const m = mockFrom();
      m.update.mockReturnThis();
      m.eq.mockReturnThis();
      m.select.mockReturnThis();
      m.single.mockResolvedValue({ data: updated, error: null });

      const result = await update('1', input, userId);

      expect(result).toEqual(updated);
    });
  });

  describe('remove', () => {
    it('deletes a task scoped to user', async () => {
      const m = mockFrom();
      m.delete.mockReturnThis();
      m.eq.mockResolvedValue({ error: null });

      await remove('1', userId);

      expect(m.eq).toHaveBeenCalledWith('user_id', userId);
    });
  });

  describe('reorder', () => {
    it('batch updates task positions', async () => {
      const items = [
        { id: '1', position: 0 },
        { id: '2', position: 1 },
      ];
      const m = mockFrom();
      m.upsert.mockResolvedValue({ error: null });

      await reorder(projectId, items, userId);

      expect(m.upsert).toHaveBeenCalledWith([
        { id: '1', position: 0, project_id: projectId, user_id: userId },
        { id: '2', position: 1, project_id: projectId, user_id: userId },
      ]);
    });
  });
});
