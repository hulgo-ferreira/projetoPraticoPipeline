import { describe, it, expect } from 'vitest';
import { createServerClient } from '@/lib/supabase/server';

describe('Supabase server client', () => {
  it('creates a client instance', () => {
    const client = createServerClient();
    expect(client).toBeDefined();
    expect(client.from).toBeDefined();
  });

  it('uses service role key from environment', () => {
    expect(process.env.SUPABASE_SERVICE_ROLE_KEY).toBeDefined();
  });

  it('uses Supabase URL from environment', () => {
    expect(process.env.NEXT_PUBLIC_SUPABASE_URL).toBeDefined();
  });
});

describe('Supabase connection', () => {
  it('can connect and query database info', async () => {
    const client = createServerClient();
    const { data, error } = await client
      .from('projects')
      .select('count', { count: 'exact', head: true });

    expect(error).toBeNull();
    expect(data).toBeDefined();
  });
});
