import { describe, it, expect, vi } from 'vitest';
import { ApiError, handleApiError } from '@/lib/api/errors';

describe('ApiError', () => {
  it('creates an error with status, type, and message', () => {
    const error = new ApiError(404, 'not_found', 'Resource not found');

    expect(error.status).toBe(404);
    expect(error.type).toBe('not_found');
    expect(error.message).toBe('Resource not found');
    expect(error.errors).toBeUndefined();
  });

  it('creates an error with field errors', () => {
    const fieldErrors = [{ field: 'title', message: 'Title is required' }];
    const error = new ApiError(422, 'validation_error', 'Validation failed', fieldErrors);

    expect(error.errors).toEqual(fieldErrors);
  });
});

describe('handleApiError', () => {
  it('returns 404 response for not_found ApiError', async () => {
    const error = new ApiError(404, 'not_found', 'Project not found');
    const response = handleApiError(error);

    expect(response.status).toBe(404);
    const body = await response.json();
    expect(body).toEqual({
      error: { type: 'not_found', detail: 'Project not found' },
    });
  });

  it('returns 422 response with field errors', async () => {
    const error = new ApiError(422, 'validation_error', 'Validation failed', [
      { field: 'title', message: 'Title is required' },
    ]);
    const response = handleApiError(error);

    expect(response.status).toBe(422);
    const body = await response.json();
    expect(body).toEqual({
      error: {
        type: 'validation_error',
        detail: 'Validation failed',
        errors: [{ field: 'title', message: 'Title is required' }],
      },
    });
  });

  it('returns 401 response for auth_error ApiError', async () => {
    const error = new ApiError(401, 'auth_error', 'Authentication required');
    const response = handleApiError(error);

    expect(response.status).toBe(401);
    const body = await response.json();
    expect(body).toEqual({
      error: { type: 'auth_error', detail: 'Authentication required' },
    });
  });

  it('returns 500 for unexpected errors', async () => {
    const consoleSpy = vi.spyOn(console, 'error').mockImplementation(() => {});
    const error = new Error('Database connection failed');
    const response = handleApiError(error);

    expect(response.status).toBe(500);
    const body = await response.json();
    expect(body).toEqual({
      error: { type: 'internal_error', detail: 'An unexpected error occurred' },
    });
    consoleSpy.mockRestore();
  });
});
