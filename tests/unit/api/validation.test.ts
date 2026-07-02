import { describe, it, expect } from 'vitest';
import { z } from 'zod';
import { validateBody } from '@/lib/api/validation';

const testSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  age: z.number().int().positive().optional(),
});

describe('validateBody', () => {
  it('returns parsed data for valid input', () => {
    const result = validateBody(testSchema, { name: 'Test', age: 25 });

    expect(result).toEqual({ name: 'Test', age: 25 });
  });

  it('returns parsed data with optional fields omitted', () => {
    const result = validateBody(testSchema, { name: 'Test' });

    expect(result).toEqual({ name: 'Test' });
  });

  it('throws ApiError for invalid input', () => {
    try {
      validateBody(testSchema, { name: '' });
      expect.unreachable('Should have thrown');
    } catch (error: any) {
      expect(error.status).toBe(422);
      expect(error.type).toBe('validation_error');
      expect(error.errors).toBeDefined();
      expect(error.errors[0].field).toBe('name');
    }
  });

  it('throws ApiError with multiple field errors', () => {
    try {
      validateBody(testSchema, { name: '', age: -1 });
      expect.unreachable('Should have thrown');
    } catch (error: any) {
      expect(error.status).toBe(422);
      expect(error.errors.length).toBeGreaterThanOrEqual(2);
    }
  });

  it('throws ApiError for extra unknown fields by default', () => {
    const strictSchema = z.object({ name: z.string() }).strict();

    try {
      validateBody(strictSchema, { name: 'Test', extra: 'field' });
      expect.unreachable('Should have thrown');
    } catch (error: any) {
      expect(error.status).toBe(422);
    }
  });
});
