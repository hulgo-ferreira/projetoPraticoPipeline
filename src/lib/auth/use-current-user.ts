'use client';

import { useUser } from '@clerk/nextjs';

export function useCurrentUser() {
  const { isLoaded, isSignedIn, user } = useUser();

  return {
    isLoaded,
    isSignedIn,
    user: isSignedIn
      ? {
          id: user.id,
          email: user.primaryEmailAddress?.emailAddress ?? '',
          name: user.fullName ?? user.username ?? '',
          imageUrl: user.imageUrl,
        }
      : null,
  };
}
