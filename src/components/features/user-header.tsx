'use client';

import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { useCurrentUser } from '@/lib/auth/use-current-user';

export function UserHeader() {
  const { isLoaded, isSignedIn, user } = useCurrentUser();

  return (
    <header className="border-b border-gray-200 bg-white">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="/dashboard" className="text-lg font-bold text-gray-900">
          Gerenciador de Projetos
        </Link>

        <div className="flex items-center gap-4">
          {!isLoaded ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200" />
          ) : isSignedIn ? (
            <>
              <span className="hidden text-sm text-gray-600 sm:block">{user?.name}</span>
              <UserButton />
            </>
          ) : (
            <Link
              href="/sign-in"
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700"
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
