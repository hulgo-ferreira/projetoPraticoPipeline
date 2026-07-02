import { describe, it, expect, vi, beforeEach } from 'vitest';

vi.mock('@/lib/api/errors', () => ({
  ApiError: class ApiError extends Error {
    constructor(
      public status: number,
      public type: string,
      message: string,
      public errors?: { field: string; message: string }[]
    ) {
      super(message);
      this.name = 'ApiError';
    }
  },
}));

const mockAuth = vi.fn();
const mockCurrentUser = vi.fn();

vi.mock('@clerk/nextjs/server', () => ({
  auth: () => mockAuth(),
  currentUser: () => mockCurrentUser(),
}));

import { getAuthUserId, requireAuth, getCurrentUser } from '@/lib/api/auth';

describe('getAuthUserId', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns userId when Clerk auth succeeds', async () => {
    mockAuth.mockResolvedValue({ userId: 'user_123' });
    const result = await getAuthUserId();
    expect(result).toBe('user_123');
  });

  it('returns null when Clerk auth returns no userId', async () => {
    mockAuth.mockResolvedValue({ userId: null });
    const result = await getAuthUserId();
    expect(result).toBeNull();
  });

  it('throws ApiError when Clerk auth throws', async () => {
    mockAuth.mockRejectedValue(new Error('Clerk error'));
    try {
      await getAuthUserId();
      expect.unreachable('Should have thrown');
    } catch (error: any) {
      expect(error.status).toBe(500);
      expect(error.type).toBe('internal_error');
    }
  });
});

describe('requireAuth', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns userId when authenticated', async () => {
    mockAuth.mockResolvedValue({ userId: 'user_123' });
    const result = await requireAuth();
    expect(result).toBe('user_123');
  });

  it('throws 401 ApiError when not authenticated', async () => {
    mockAuth.mockResolvedValue({ userId: null });
    try {
      await requireAuth();
      expect.unreachable('Should have thrown');
    } catch (error: any) {
      expect(error.status).toBe(401);
      expect(error.type).toBe('auth_error');
    }
  });
});

describe('getCurrentUser', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('returns user data when authenticated', async () => {
    mockCurrentUser.mockResolvedValue({
      id: 'user_123',
      primaryEmailAddress: { emailAddress: 'test@example.com' },
      fullName: 'Test User',
      username: null,
      imageUrl: 'https://example.com/avatar.png',
    });

    const result = await getCurrentUser();
    expect(result).toEqual({
      id: 'user_123',
      email: 'test@example.com',
      name: 'Test User',
      imageUrl: 'https://example.com/avatar.png',
    });
  });

  it('returns null when not authenticated', async () => {
    mockCurrentUser.mockResolvedValue(null);
    const result = await getCurrentUser();
    expect(result).toBeNull();
  });

  it('returns null when Clerk throws an error', async () => {
    mockCurrentUser.mockRejectedValue(new Error('Clerk error'));
    const result = await getCurrentUser();
    expect(result).toBeNull();
  });

  it('falls back to username when fullName is null', async () => {
    mockCurrentUser.mockResolvedValue({
      id: 'user_123',
      primaryEmailAddress: { emailAddress: 'test@example.com' },
      fullName: null,
      username: 'testuser',
      imageUrl: '',
    });

    const result = await getCurrentUser();
    expect(result?.name).toBe('testuser');
  });
});
