import { describe, it, expect } from 'vitest';
import { createTaskSchema, updateTaskSchema } from '@/lib/validation/task';

const validUuid = '550e8400-e29b-41d4-a716-446655440000';

describe('createTaskSchema', () => {
  it('accepts minimal valid input', () => {
    const result = createTaskSchema.safeParse({
      title: 'Task',
      project_id: validUuid,
    });
    expect(result.success).toBe(true);
  });

  it('accepts full valid input', () => {
    const result = createTaskSchema.safeParse({
      project_id: validUuid,
      title: 'My Task',
      description: 'Description',
      status: 'doing',
      priority: 'high',
      position: 1,
      due_date: '2026-07-01T00:00:00Z',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty title', () => {
    const result = createTaskSchema.safeParse({
      title: '',
      project_id: validUuid,
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid status', () => {
    const result = createTaskSchema.safeParse({
      title: 'Task',
      project_id: validUuid,
      status: 'invalid',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toContain('status');
    }
  });

  it('rejects invalid priority', () => {
    const result = createTaskSchema.safeParse({
      title: 'Task',
      project_id: validUuid,
      priority: 'urgent',
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid UUID', () => {
    const result = createTaskSchema.safeParse({
      title: 'Task',
      project_id: 'not-a-uuid',
    });
    expect(result.success).toBe(false);
  });

  it('rejects negative position', () => {
    const result = createTaskSchema.safeParse({
      title: 'Task',
      project_id: validUuid,
      position: -1,
    });
    expect(result.success).toBe(false);
  });

  it('rejects invalid due_date format', () => {
    const result = createTaskSchema.safeParse({
      title: 'Task',
      project_id: validUuid,
      due_date: 'not-a-date',
    });
    expect(result.success).toBe(false);
  });
});

describe('updateTaskSchema', () => {
  it('accepts partial data', () => {
    const result = updateTaskSchema.safeParse({ status: 'done' });
    expect(result.success).toBe(true);
  });

  it('accepts empty object', () => {
    const result = updateTaskSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('rejects invalid status', () => {
    const result = updateTaskSchema.safeParse({ status: 'invalid' });
    expect(result.success).toBe(false);
  });
});
