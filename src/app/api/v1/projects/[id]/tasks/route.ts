import { findAll, create } from '@/lib/db/tasks';
import { findById as findProject } from '@/lib/db/projects';
import { createTaskSchema } from '@/lib/validation/task';
import { requireAuth } from '@/lib/api/auth';
import { success, created } from '@/lib/api/response';
import { validateBody } from '@/lib/api/validation';
import { handleApiError, ApiError } from '@/lib/api/errors';

async function requireProjectOwner(projectId: string, userId: string): Promise<void> {
  const project = await findProject(projectId, userId);
  if (!project) {
    throw new ApiError(404, 'not_found', 'Project not found');
  }
}

export async function GET(_request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await requireAuth();
    await requireProjectOwner(params.id, userId);
    const tasks = await findAll(params.id, userId);
    return success(tasks);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request, { params }: { params: { id: string } }) {
  try {
    const userId = await requireAuth();
    await requireProjectOwner(params.id, userId);
    const body = await request.json();
    const data = validateBody(createTaskSchema, { ...body, project_id: params.id });
    const task = await create(data, userId);
    return created(task, `/api/v1/tasks/${task.id}`);
  } catch (error) {
    return handleApiError(error);
  }
}
