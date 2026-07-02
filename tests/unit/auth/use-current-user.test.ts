// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { renderHook } from '@testing-library/react';
import { useCurrentUser } from '@/lib/auth/use-current-user';

const mockUseUser = vi.fn();

vi.mock('@clerk/nextjs', () => ({
  useUser: () => mockUseUser(),
}));

describe('useCurrentUser', () => {
  it('returns user data when authenticated', () => {
    mockUseUser.mockReturnValue({
      isLoaded: true,
      isSignedIn: true,
      user: {
        id: 'user_123',
        primaryEmailAddress: { emailAddress: 'test@example.com' },
        fullName: 'Test User',
        username: null,
        imageUrl: 'https://example.com/avatar.png',
      },
    });

    const { result } = renderHook(() => useCurrentUser());

    expect(result.current.isLoaded).toBe(true);
    expect(result.current.isSignedIn).toBe(true);
    expect(result.current.user).toEqual({
      id: 'user_123',
      email: 'test@example.com',
      name: 'Test User',
      imageUrl: 'https://example.com/avatar.png',
    });
  });

  it('returns null user when not authenticated', () => {
    mockUseUser.mockReturnValue({
      isLoaded: true,
      isSignedIn: false,
      user: null,
    });

    const { result } = renderHook(() => useCurrentUser());

    expect(result.current.isLoaded).toBe(true);
    expect(result.current.isSignedIn).toBe(false);
    expect(result.current.user).toBeNull();
  });

  it('returns isLoaded false while loading', () => {
    mockUseUser.mockReturnValue({
      isLoaded: false,
      isSignedIn: false,
      user: null,
    });

    const { result } = renderHook(() => useCurrentUser());

    expect(result.current.isLoaded).toBe(false);
    expect(result.current.isSignedIn).toBe(false);
    expect(result.current.user).toBeNull();
  });
});
