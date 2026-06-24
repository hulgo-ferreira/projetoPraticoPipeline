import { createServerClient } from '@/lib/supabase/server';
import type { Project, CreateProjectInput, UpdateProjectInput } from '@/types/database';

export async function findAll(userId: string): Promise<Project[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('user_id', userId)
    .order('created_at', { ascending: false });

  if (error) throw error;
  return data;
}

export async function findById(id: string, userId: string): Promise<Project | null> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('projects')
    .select('*')
    .eq('id', id)
    .eq('user_id', userId)
    .single();

  if (error) {
    if (error.code === 'PGRST116') return null;
    throw error;
  }
  return data;
}

export async function create(data: CreateProjectInput, userId: string): Promise<Project> {
  const supabase = createServerClient();
  const { data: project, error } = await supabase
    .from('projects')
    .insert({ ...data, user_id: userId })
    .select()
    .single();

  if (error) throw error;
  return project;
}

export async function update(id: string, data: UpdateProjectInput, userId: string): Promise<Project> {
  const supabase = createServerClient();
  const { data: project, error } = await supabase
    .from('projects')
    .update(data)
    .eq('id', id)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return project;
}

export async function remove(id: string, userId: string): Promise<void> {
  const supabase = createServerClient();
  const { error } = await supabase
    .from('projects')
    .delete()
    .eq('id', id)
    .eq('user_id', userId);

  if (error) throw error;
}
