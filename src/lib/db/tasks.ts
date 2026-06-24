import { createServerClient } from '@/lib/supabase/server';
import type { Task, CreateTaskInput, UpdateTaskInput } from '@/types/database';

export async function findAll(projectId: string, userId: string): Promise<Task[]> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('tasks')
    .select('*')
    .eq('project_id', projectId)
    .eq('user_id', userId)
    .order('position', { ascending: true });

  if (error) throw error;
  return data;
}

export async function findById(id: string, userId: string): Promise<Task | null> {
  const supabase = createServerClient();
  const { data, error } = await supabase
    .from('tasks')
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

export async function create(data: CreateTaskInput, userId: string): Promise<Task> {
  const supabase = createServerClient();
  const { data: task, error } = await supabase
    .from('tasks')
    .insert({ ...data, user_id: userId })
    .select()
    .single();

  if (error) throw error;
  return task;
}

export async function update(id: string, data: UpdateTaskInput, userId: string): Promise<Task> {
  const supabase = createServerClient();
  const { data: task, error } = await supabase
    .from('tasks')
    .update(data)
    .eq('id', id)
    .eq('user_id', userId)
    .select()
    .single();

  if (error) throw error;
  return task;
}

export async function remove(id: string, userId: string): Promise<void> {
  const supabase = createServerClient();
  const { error } = await supabase
    .from('tasks')
    .delete()
    .eq('id', id)
    .eq('user_id', userId);

  if (error) throw error;
}

export interface ReorderItem {
  id: string;
  position: number;
}

export async function reorder(projectId: string, items: ReorderItem[], userId: string): Promise<void> {
  const supabase = createServerClient();

  const updates = items.map((item) => ({
    id: item.id,
    position: item.position,
  }));

  const { error } = await supabase
    .from('tasks')
    .upsert(
      updates.map((u) => ({
        ...u,
        project_id: projectId,
        user_id: userId,
      }))
    );

  if (error) throw error;
}
