// @vitest-environment jsdom
import { describe, it, expect, vi } from 'vitest';
import { render } from '@testing-library/react';
import React from 'react';

const mockUseCurrentUser = vi.fn();

vi.mock('@/lib/auth/use-current-user', () => ({
  useCurrentUser: () => mockUseCurrentUser(),
}));

vi.mock('@clerk/nextjs', () => ({
  UserButton: ({ userButtonProps }: { userButtonProps?: Record<string, unknown> }) =>
    React.createElement('button', { 'data-testid': 'user-button', ...userButtonProps }, 'User'),
}));

describe('UserHeader', () => {
  it('shows loading skeleton when auth is loading', async () => {
    mockUseCurrentUser.mockReturnValue({
      isLoaded: false,
      isSignedIn: false,
      user: null,
    });

    const { UserHeader } = await import('@/components/features/user-header');
    const { container } = render(React.createElement(UserHeader));
    expect(container.querySelector('.animate-pulse')).toBeTruthy();
  });

  it('shows user name and UserButton when authenticated', async () => {
    mockUseCurrentUser.mockReturnValue({
      isLoaded: true,
      isSignedIn: true,
      user: {
        id: 'user_123',
        email: 'test@example.com',
        name: 'Test User',
        imageUrl: 'https://example.com/avatar.png',
      },
    });

    const { UserHeader } = await import('@/components/features/user-header');
    const { container } = render(React.createElement(UserHeader));
    expect(container.textContent).toContain('Test User');
    expect(container.querySelector('[data-testid="user-button"]')).toBeTruthy();
  });

  it('shows "Entrar" link when not signed in', async () => {
    mockUseCurrentUser.mockReturnValue({
      isLoaded: true,
      isSignedIn: false,
      user: null,
    });

    const { UserHeader } = await import('@/components/features/user-header');
    const { container } = render(React.createElement(UserHeader));
    const link = container.querySelector('a[href="/sign-in"]');
    expect(link).toBeTruthy();
    expect(link?.textContent).toBe('Entrar');
  });
});
