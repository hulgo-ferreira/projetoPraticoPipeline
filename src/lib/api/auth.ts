import { auth, currentUser } from '@clerk/nextjs/server';
import { ApiError } from './errors';

export async function getAuthUserId(): Promise<string | null> {
  try {
    const session = await auth();
    return session.userId ?? null;
  } catch {
    throw new ApiError(
      500,
      'internal_error',
      'Authentication not configured correctly.'
    );
  }
}

export async function requireAuth(): Promise<string> {
  const userId = await getAuthUserId();
  if (!userId) {
    throw new ApiError(401, 'auth_error', 'Authentication required');
  }
  return userId;
}

export type CurrentUser = {
  id: string;
  email: string;
  name: string;
  imageUrl: string;
};

export async function getCurrentUser(): Promise<CurrentUser | null> {
  try {
    const clerkUser = await currentUser();
    if (!clerkUser) return null;

    return {
      id: clerkUser.id,
      email: clerkUser.primaryEmailAddress?.emailAddress ?? '',
      name: clerkUser.fullName ?? clerkUser.username ?? '',
      imageUrl: clerkUser.imageUrl,
    };
  } catch {
    return null;
  }
}

export async function requireAuthRedirect(): Promise<CurrentUser> {
  const user = await getCurrentUser();
  if (!user) {
    const { redirect } = await import('next/navigation');
    redirect('/sign-in');
    throw new Error('Redirect');
  }
  return user;
}
