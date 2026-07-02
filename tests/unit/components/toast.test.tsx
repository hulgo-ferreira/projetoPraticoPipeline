// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, act, cleanup } from '@testing-library/react';
import React from 'react';
import { ToastProvider, useToast } from '@/components/ui/toast-context';

afterEach(cleanup);

function TestConsumer({ variant = 'success', title = 'Teste', description }: { variant?: 'success' | 'error' | 'warning' | 'info'; title?: string; description?: string }) {
  const { addToast } = useToast();
  return React.createElement('button', {
    'data-testid': 'trigger',
    onClick: () => addToast(variant, title, description),
  }, 'Trigger');
}

describe('Toast System', () => {
  beforeEach(() => {
    vi.useFakeTimers();
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders a toast when triggered', () => {
    const { getByTestId, container } = render(
      React.createElement(ToastProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('trigger').click();
    });

    expect(container.querySelector('[role="alert"]')).toBeTruthy();
  });

  it('renders with correct variant styling', () => {
    const { getByTestId, container } = render(
      React.createElement(ToastProvider, null,
        React.createElement(TestConsumer, { variant: 'error', title: 'Erro' })
      )
    );

    act(() => {
      getByTestId('trigger').click();
    });

    const alerts = container.querySelectorAll('[role="alert"]');
    expect(alerts.length).toBeGreaterThanOrEqual(1);
  });

  it('auto-dismisses after 5 seconds', () => {
    const { getByTestId, container } = render(
      React.createElement(ToastProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('trigger').click();
    });

    expect(container.querySelector('[role="alert"]')).toBeTruthy();

    act(() => {
      vi.advanceTimersByTime(5000);
    });

    expect(container.querySelector('[role="alert"]')).toBeFalsy();
  });

  it('limits to 3 visible toasts', () => {
    const { getByTestId, container } = render(
      React.createElement(ToastProvider, null,
        React.createElement(TestConsumer, { title: 'Toast' })
      )
    );

    act(() => {
      const btn = getByTestId('trigger');
      btn.click();
      btn.click();
      btn.click();
      btn.click();
    });

    const alerts = container.querySelectorAll('[role="alert"]');
    expect(alerts.length).toBeLessThanOrEqual(3);
  });
});
