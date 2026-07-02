import { describe, it, expect } from 'vitest';
import { success, created, noContent } from '@/lib/api/response';

describe('success', () => {
  it('returns 200 with data', async () => {
    const data = { id: '1', title: 'Test' };
    const response = success(data);

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ data });
  });

  it('returns 200 with array data', async () => {
    const data = [{ id: '1' }, { id: '2' }];
    const response = success(data);

    expect(response.status).toBe(200);
    const body = await response.json();
    expect(body).toEqual({ data });
  });
});

describe('created', () => {
  it('returns 201 with data and Location header', async () => {
    const data = { id: '1', title: 'New' };
    const response = created(data, '/api/v1/projects/1');

    expect(response.status).toBe(201);
    expect(response.headers.get('Location')).toBe('/api/v1/projects/1');
    const body = await response.json();
    expect(body).toEqual({ data });
  });
});

describe('noContent', () => {
  it('returns 204 with no body', () => {
    const response = noContent();

    expect(response.status).toBe(204);
  });
});
