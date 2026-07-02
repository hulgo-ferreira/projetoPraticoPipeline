import { z } from 'zod';
import { TaskStatus, Priority } from '@/types/database';

const uuidRegex = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;

export const createTaskSchema = z.object({
  project_id: z.string().regex(uuidRegex, 'Invalid UUID'),
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(Priority).optional(),
  position: z.number().int().nonnegative().optional(),
  due_date: z.string().datetime({ offset: true }).optional(),
});

export const updateTaskSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().optional(),
  status: z.nativeEnum(TaskStatus).optional(),
  priority: z.nativeEnum(Priority).optional(),
  position: z.number().int().nonnegative().optional(),
  due_date: z.string().datetime({ offset: true }).optional(),
});
