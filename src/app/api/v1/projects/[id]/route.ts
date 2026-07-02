import { findById, update, remove } from '@/lib/db/projects';
import { updateProjectSchema } from '@/lib/validation/project';
import { requireAuth } from '@/lib/api/auth';
import { success, noContent } from '@/lib/api/response';
import { validateBody } from '@/lib/api/validation';
import { handleApiError } from '@/lib/api/errors';

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await requireAuth();
    const project = await findById(params.id, userId);
    if (!project) {
      return Response.json(
        { error: { type: 'not_found', detail: 'Project not found' } },
        { status: 404 }
      );
    }
    return success(project);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function PUT(request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await requireAuth();
    const project = await findById(params.id, userId);
    if (!project) {
      return Response.json(
        { error: { type: 'not_found', detail: 'Project not found' } },
        { status: 404 }
      );
    }
    const body = await request.json();
    const data = validateBody(updateProjectSchema, body);
    const updated = await update(params.id, data, userId);
    return success(updated);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function DELETE(_request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await requireAuth();
    const project = await findById(params.id, userId);
    if (!project) {
      return Response.json(
        { error: { type: 'not_found', detail: 'Project not found' } },
        { status: 404 }
      );
    }
    await remove(params.id, userId);
    return noContent();
  } catch (error) {
    return handleApiError(error);
  }
}
