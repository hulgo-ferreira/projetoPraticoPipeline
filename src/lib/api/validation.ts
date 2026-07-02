import { z } from 'zod';
import { ApiError } from './errors';

export function validateBody<T>(schema: z.ZodSchema<T>, body: unknown): T {
  const result = schema.safeParse(body);
  if (!result.success) {
    const errors = result.error.issues.map((issue) => ({
      field: issue.path.join('.'),
      message: issue.message,
    }));
    throw new ApiError(422, 'validation_error', 'Validation failed', errors);
  }
  return result.data;
}
