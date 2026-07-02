import { reorder } from '@/lib/db/tasks';
import { findById as findProject } from '@/lib/db/projects';
import { requireAuth } from '@/lib/api/auth';
import { success } from '@/lib/api/response';
import { handleApiError } from '@/lib/api/errors';
import { z } from 'zod';
import { validateBody } from '@/lib/api/validation';

const reorderSchema = z.object({
  tasks: z.array(
    z.object({
      id: z.string().uuid('Invalid UUID'),
      position: z.number().int().nonnegative(),
    })
  ),
});

export async function PATCH(request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await requireAuth();

    const project = await findProject(params.id, userId);
    if (!project) {
      return Response.json(
        { error: { type: 'not_found', detail: 'Project not found' } },
        { status: 404 }
      );
    }

    const body = await request.json();
    const data = validateBody(reorderSchema, body);
    await reorder(params.id, data.tasks, userId);
    return success({ success: true });
  } catch (error) {
    return handleApiError(error);
  }
}
