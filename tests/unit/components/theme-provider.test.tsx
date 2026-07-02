// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, act, cleanup } from '@testing-library/react';
import React from 'react';
import { ThemeProvider, useTheme } from '@/components/layout/theme-provider';

afterEach(cleanup);

function TestConsumer() {
  const { theme, toggleTheme } = useTheme();
  return React.createElement('div', null,
    React.createElement('span', { 'data-testid': 'theme' }, theme),
    React.createElement('button', { 'data-testid': 'toggle', onClick: toggleTheme }, 'Toggle')
  );
}

beforeEach(() => {
  localStorage.clear();
  document.documentElement.classList.remove('dark');
  window.matchMedia = vi.fn().mockImplementation((query: string) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: vi.fn(),
    removeListener: vi.fn(),
    addEventListener: vi.fn(),
    removeEventListener: vi.fn(),
    dispatchEvent: vi.fn(),
  }));
});

describe('ThemeProvider', () => {
  it('provides default theme as light', () => {
    const { getByTestId } = render(
      React.createElement(ThemeProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    expect(getByTestId('theme').textContent).toBe('light');
  });

  it('toggles theme when toggleTheme is called', () => {
    const { getByTestId } = render(
      React.createElement(ThemeProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('toggle').click();
    });

    expect(getByTestId('theme').textContent).toBe('dark');
    expect(document.documentElement.classList.contains('dark')).toBe(true);
  });

  it('persists theme in localStorage', () => {
    const { getByTestId, unmount } = render(
      React.createElement(ThemeProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('toggle').click();
    });

    expect(localStorage.getItem('theme')).toBe('dark');

    unmount();

    const { getByTestId: getByTestId2 } = render(
      React.createElement(ThemeProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    expect(getByTestId2('theme').textContent).toBe('dark');
  });

  it('throws an error when useTheme is used outside provider', () => {
    expect(() => {
      render(React.createElement(TestConsumer, null));
    }).toThrow('useTheme must be used within a ThemeProvider');
  });
});
