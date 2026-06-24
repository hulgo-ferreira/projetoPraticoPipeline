import { describe, it, expect, vi, beforeEach } from 'vitest';
import { findAll, findById, create, update, remove } from '@/lib/db/projects';

const mockFrom = vi.fn();
const mockSelect = vi.fn();
const mockInsert = vi.fn();
const mockUpdate = vi.fn();
const mockDelete = vi.fn();
const mockEq = vi.fn();
const mockOrder = vi.fn();
const mockSingle = vi.fn();

vi.mock('@/lib/supabase/server', () => ({
  createServerClient: vi.fn(() => ({
    from: mockFrom,
  })),
}));

function mockChain(returns: Record<string, unknown>) {
  mockSelect.mockReturnValue(returns);
  mockInsert.mockReturnValue(returns);
  mockUpdate.mockReturnValue(returns);
  mockDelete.mockReturnValue(returns);
}

beforeEach(() => {
  vi.clearAllMocks();
  mockFrom.mockReturnValue({
    select: mockSelect,
    insert: mockInsert,
    update: mockUpdate,
    delete: mockDelete,
  });
  mockSelect.mockReturnThis();
  mockInsert.mockReturnThis();
  mockUpdate.mockReturnThis();
  mockDelete.mockReturnThis();
  mockEq.mockReturnThis();
  mockOrder.mockReturnThis();
  mockSingle.mockReturnThis();
});

describe('projects DAL', () => {
  const userId = 'user_123';

  describe('findAll', () => {
    it('returns projects for the given user', async () => {
      const fakeProjects = [{ id: '1', title: 'Project', user_id: userId }];
      mockEq.mockResolvedValue({ data: fakeProjects, error: null });

      const result = await findAll(userId);

      expect(result).toEqual(fakeProjects);
      expect(mockFrom).toHaveBeenCalledWith('projects');
      expect(mockEq).toHaveBeenCalledWith('user_id', userId);
    });
  });

  describe('findById', () => {
    it('returns a project when found', async () => {
      const fakeProject = { id: '1', title: 'Project', user_id: userId };
      mockSingle.mockResolvedValue({ data: fakeProject, error: null });

      const result = await findById('1', userId);

      expect(result).toEqual(fakeProject);
      expect(mockEq).toHaveBeenCalledWith('user_id', userId);
    });

    it('returns null when project not found', async () => {
      mockSingle.mockResolvedValue({
        data: null,
        error: { code: 'PGRST116', message: 'Not found', details: '', hint: '' },
      });

      const result = await findById('1', userId);

      expect(result).toBeNull();
    });

    it('returns null for non-owned project', async () => {
      mockSingle.mockResolvedValue({
        data: null,
        error: { code: 'PGRST116', message: 'Not found', details: '', hint: '' },
      });

      const result = await findById('1', 'other_user');

      expect(result).toBeNull();
    });
  });

  describe('create', () => {
    it('creates a project with user_id', async () => {
      const input = { title: 'New Project' };
      const created = { id: '1', ...input, user_id: userId };
      mockSingle.mockResolvedValue({ data: created, error: null });

      const result = await create(input, userId);

      expect(result).toEqual(created);
      expect(mockInsert).toHaveBeenCalledWith({ ...input, user_id: userId });
    });
  });

  describe('update', () => {
    it('updates a project scoped to user', async () => {
      const input = { title: 'Updated' };
      const updated = { id: '1', title: 'Updated', user_id: userId };
      mockSingle.mockResolvedValue({ data: updated, error: null });

      const result = await update('1', input, userId);

      expect(result).toEqual(updated);
      expect(mockEq).toHaveBeenCalledWith('user_id', userId);
    });
  });

  describe('remove', () => {
    it('deletes a project scoped to user', async () => {
      mockEq.mockResolvedValue({ error: null });

      await remove('1', userId);

      expect(mockEq).toHaveBeenCalledWith('user_id', userId);
    });
  });
});
