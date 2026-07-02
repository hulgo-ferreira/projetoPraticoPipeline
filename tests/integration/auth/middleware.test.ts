import { describe, it, expect, vi } from 'vitest';
import type { NextRequest } from 'next/server';

vi.mock('@clerk/nextjs/server', () => ({
  clerkMiddleware: (handler: any) => {
    return async (req: NextRequest, event: any) => {
      const auth = {
        protect: async () => {
          throw new Error('redirect');
        },
      };
      try {
        return await handler(auth, req, event);
      } catch {
        return new Response(null, {
          status: 307,
          headers: { Location: '/sign-in' },
        });
      }
    };
  },
  createRouteMatcher: (routes: string[]) => {
    return (req: { nextUrl: { pathname: string } }) => {
      return routes.some((route) => {
        const pattern = route.replace(/\(\.\*\)/g, '.*');
        return new RegExp(`^${pattern}$`).test(req.nextUrl.pathname);
      });
    };
  },
}));

describe('Middleware route protection', () => {
  it('redirects unauthenticated requests to sign-in for protected routes', async () => {
    const { default: middleware } = await import('@/middleware');

    const req = {
      url: 'http://localhost:3000/dashboard',
      nextUrl: { pathname: '/dashboard' },
    } as NextRequest;
    const event = {} as any;
    const response = await middleware(req, event);

    expect(response).toBeDefined();
    expect(response!.status).toBe(307);
    expect(response!.headers.get('Location')).toBe('/sign-in');
  });

  it('allows public routes without authentication', async () => {
    const { default: middleware } = await import('@/middleware');
    const req = {
      url: 'http://localhost:3000/sign-in',
      nextUrl: { pathname: '/sign-in' },
    } as NextRequest;
    const event = {} as any;
    const response = await middleware(req, event);

    expect(response).toBeUndefined();
  });

  it('allows root path without authentication', async () => {
    const { default: middleware } = await import('@/middleware');
    const req = {
      url: 'http://localhost:3000/',
      nextUrl: { pathname: '/' },
    } as NextRequest;
    const event = {} as any;
    const response = await middleware(req, event);

    expect(response).toBeUndefined();
  });
});
