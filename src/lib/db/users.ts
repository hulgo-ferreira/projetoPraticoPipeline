import { createServerClient } from '@/lib/supabase/server';

export type ClerkUserData = {
  clerk_id: string;
  email: string;
  name: string;
  avatar_url?: string | null;
};

export async function upsertUser(userData: ClerkUserData) {
  const supabase = createServerClient();

  const existing = await supabase
    .from('users')
    .select('id')
    .eq('clerk_id', userData.clerk_id)
    .maybeSingle();

  if (existing.data) {
    const result = await supabase
      .from('users')
      .update({
        email: userData.email,
        name: userData.name,
        avatar_url: userData.avatar_url ?? null,
      })
      .eq('clerk_id', userData.clerk_id)
      .select()
      .single();

    if (result.error) throw result.error;
    return result.data;
  }

  const result = await supabase
    .from('users')
    .insert({
      clerk_id: userData.clerk_id,
      email: userData.email,
      name: userData.name,
      avatar_url: userData.avatar_url ?? null,
    })
    .select()
    .single();

  if (result.error) throw result.error;
  return result.data;
}

export async function deleteUser(clerkId: string) {
  const supabase = createServerClient();

  const { error } = await supabase
    .from('users')
    .delete()
    .eq('clerk_id', clerkId);

  if (error) throw error;
}
