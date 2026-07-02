// @vitest-environment jsdom
import { describe, it, expect, afterEach } from 'vitest';
import { render, cleanup } from '@testing-library/react';
import React from 'react';
import { Spinner } from '@/components/ui/spinner';

afterEach(cleanup);

describe('Spinner', () => {
  it('renders with default size (md)', () => {
    const { container } = render(React.createElement(Spinner));
    const svg = container.querySelector('svg');
    expect(svg).toBeTruthy();
    const cls = svg?.getAttribute('class') || '';
    expect(cls.includes('h-6') && cls.includes('w-6')).toBe(true);
  });

  it('renders with sm size', () => {
    const { container } = render(React.createElement(Spinner, { size: 'sm' }));
    const svg = container.querySelector('svg');
    const cls = svg?.getAttribute('class') || '';
    expect(cls.includes('h-4') && cls.includes('w-4')).toBe(true);
  });

  it('renders with lg size', () => {
    const { container } = render(React.createElement(Spinner, { size: 'lg' }));
    const svg = container.querySelector('svg');
    const cls = svg?.getAttribute('class') || '';
    expect(cls.includes('h-8') && cls.includes('w-8')).toBe(true);
  });

  it('renders with accessible label', () => {
    const { container } = render(React.createElement(Spinner, { label: 'Carregando dados' }));
    const srOnly = container.querySelector('.sr-only');
    expect(srOnly).toBeTruthy();
    expect(srOnly?.textContent).toBe('Carregando dados');
  });

  it('has role="status" for accessibility', () => {
    const { container } = render(React.createElement(Spinner));
    const svg = container.querySelector('svg');
    expect(svg?.getAttribute('role')).toBe('status');
  });
});
