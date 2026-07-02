import { findAll, create } from '@/lib/db/projects';
import { createProjectSchema } from '@/lib/validation/project';
import { requireAuth } from '@/lib/api/auth';
import { success, created } from '@/lib/api/response';
import { validateBody } from '@/lib/api/validation';
import { handleApiError } from '@/lib/api/errors';

export async function GET() {
  try {
    const userId = await requireAuth();
    const projects = await findAll(userId);
    return success(projects);
  } catch (error) {
    return handleApiError(error);
  }
}

export async function POST(request: Request) {
  try {
    const userId = await requireAuth();
    const body = await request.json();
    const data = validateBody(createProjectSchema, body);
    const project = await create(data, userId);
    return created(project, `/api/v1/projects/${project.id}`);
  } catch (error) {
    return handleApiError(error);
  }
}
