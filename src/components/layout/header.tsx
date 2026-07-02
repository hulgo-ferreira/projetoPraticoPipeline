'use client';

import { UserButton } from '@clerk/nextjs';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { useCurrentUser } from '@/lib/auth/use-current-user';
import { ThemeToggle } from './theme-toggle';
import { useSidebar } from './sidebar-context';

const authPaths = ['/sign-in', '/sign-up'];

export function Header() {
  const pathname = usePathname();
  const isAuth = authPaths.some((p) => pathname.startsWith(p));
  const { isLoaded, isSignedIn, user } = useCurrentUser();
  const { openMobile } = useSidebar();

  return (
    <header className="border-b border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          {!isAuth && (
            <button
              onClick={openMobile}
              className="rounded-lg p-2 text-gray-500 hover:bg-gray-100 hover:text-gray-700 lg:hidden dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-200"
              aria-label="Abrir menu"
            >
              <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
            </button>
          )}
          <Link href={isAuth ? '/sign-in' : '/dashboard'} className="text-lg font-bold text-gray-900 dark:text-gray-100">
            Gerenciador de Projetos
          </Link>
        </div>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          {!isLoaded ? (
            <div className="h-8 w-8 animate-pulse rounded-full bg-gray-200 dark:bg-gray-700" />
          ) : isSignedIn ? (
            <>
              <span className="hidden text-sm text-gray-600 sm:block dark:text-gray-400">{user?.name}</span>
              <UserButton />
            </>
          ) : (
            <Link
              href="/sign-in"
              className="rounded-md bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-700 dark:bg-gray-700 dark:hover:bg-gray-600"
            >
              Entrar
            </Link>
          )}
        </div>
      </div>
    </header>
  );
}
