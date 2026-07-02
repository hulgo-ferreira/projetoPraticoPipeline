import { z } from 'zod';
import { ProjectStatus } from '@/types/database';

const hexColorRegex = /^#([0-9a-fA-F]{3}|[0-9a-fA-F]{6})$/;

export const createProjectSchema = z.object({
  title: z.string().min(1, 'Title is required').max(255),
  description: z.string().optional(),
  color: z.string().regex(hexColorRegex, 'Invalid hex color').optional(),
  status: z.nativeEnum(ProjectStatus).optional(),
});

export const updateProjectSchema = z.object({
  title: z.string().min(1).max(255).optional(),
  description: z.string().optional(),
  color: z.string().regex(hexColorRegex, 'Invalid hex color').optional(),
  status: z.nativeEnum(ProjectStatus).optional(),
});
