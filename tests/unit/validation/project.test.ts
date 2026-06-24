import { describe, it, expect } from 'vitest';
import { createProjectSchema, updateProjectSchema } from '@/lib/validation/project';

describe('createProjectSchema', () => {
  it('accepts valid input', () => {
    const result = createProjectSchema.safeParse({
      title: 'My Project',
      description: 'A description',
      color: '#ff0000',
    });
    expect(result.success).toBe(true);
  });

  it('rejects empty title', () => {
    const result = createProjectSchema.safeParse({ title: '' });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toContain('title');
    }
  });

  it('rejects title longer than 255 characters', () => {
    const result = createProjectSchema.safeParse({ title: 'x'.repeat(256) });
    expect(result.success).toBe(false);
  });

  it('rejects invalid hex color', () => {
    const result = createProjectSchema.safeParse({
      title: 'Project',
      color: 'not-a-color',
    });
    expect(result.success).toBe(false);
    if (!result.success) {
      expect(result.error.issues[0].path).toContain('color');
    }
  });

  it('accepts minimal input (title only)', () => {
    const result = createProjectSchema.safeParse({ title: 'Project' });
    expect(result.success).toBe(true);
  });

  it('accepts optional status', () => {
    const result = createProjectSchema.safeParse({ title: 'Project', status: 'archived' });
    expect(result.success).toBe(true);
  });

  it('rejects invalid status', () => {
    const result = createProjectSchema.safeParse({ title: 'Project', status: 'invalid' });
    expect(result.success).toBe(false);
  });
});

describe('updateProjectSchema', () => {
  it('accepts partial data', () => {
    const result = updateProjectSchema.safeParse({ title: 'Updated' });
    expect(result.success).toBe(true);
  });

  it('accepts empty object', () => {
    const result = updateProjectSchema.safeParse({});
    expect(result.success).toBe(true);
  });

  it('rejects invalid color', () => {
    const result = updateProjectSchema.safeParse({ color: 'bad' });
    expect(result.success).toBe(false);
  });
});
