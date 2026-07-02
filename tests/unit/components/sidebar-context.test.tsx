// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { render, act, cleanup } from '@testing-library/react';
import React from 'react';
import { SidebarProvider, useSidebar } from '@/components/layout/sidebar-context';

afterEach(cleanup);

function TestConsumer() {
  const { collapsed, mobileOpen, toggleCollapse, openMobile, closeMobile } = useSidebar();
  return React.createElement('div', null,
    React.createElement('span', { 'data-testid': 'collapsed' }, String(collapsed)),
    React.createElement('span', { 'data-testid': 'mobile-open' }, String(mobileOpen)),
    React.createElement('button', { 'data-testid': 'toggle-collapse', onClick: toggleCollapse }, 'Collapse'),
    React.createElement('button', { 'data-testid': 'open-mobile', onClick: openMobile }, 'Open'),
    React.createElement('button', { 'data-testid': 'close-mobile', onClick: closeMobile }, 'Close')
  );
}

beforeEach(() => {
  localStorage.clear();
});

describe('SidebarProvider', () => {
  it('starts with sidebar expanded and mobile closed', () => {
    const { getByTestId } = render(
      React.createElement(SidebarProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    expect(getByTestId('collapsed').textContent).toBe('false');
    expect(getByTestId('mobile-open').textContent).toBe('false');
  });

  it('toggles collapsed state', () => {
    const { getByTestId } = render(
      React.createElement(SidebarProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('toggle-collapse').click();
    });

    expect(getByTestId('collapsed').textContent).toBe('true');
  });

  it('persists collapsed state in localStorage', () => {
    const { getByTestId, unmount } = render(
      React.createElement(SidebarProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('toggle-collapse').click();
    });

    expect(localStorage.getItem('sidebar_collapsed')).toBe('true');

    unmount();

    const { getByTestId: getByTestId2 } = render(
      React.createElement(SidebarProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    expect(getByTestId2('collapsed').textContent).toBe('true');
  });

  it('opens and closes mobile drawer', () => {
    const { getByTestId } = render(
      React.createElement(SidebarProvider, null,
        React.createElement(TestConsumer, null)
      )
    );

    act(() => {
      getByTestId('open-mobile').click();
    });
    expect(getByTestId('mobile-open').textContent).toBe('true');

    act(() => {
      getByTestId('close-mobile').click();
    });
    expect(getByTestId('mobile-open').textContent).toBe('false');
  });

  it('throws error when useSidebar is used outside provider', () => {
    expect(() => {
      render(React.createElement(TestConsumer, null));
    }).toThrow('useSidebar must be used within a SidebarProvider');
  });
});
