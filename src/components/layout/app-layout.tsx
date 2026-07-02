'use client';

import { usePathname } from 'next/navigation';
import { SidebarClient } from './sidebar-client';

const authPaths = ['/sign-in', '/sign-up'];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const isAuth = authPaths.some((p) => pathname.startsWith(p));

  if (isAuth) {
    return <main className="flex-1">{children}</main>;
  }

  return (
    <div className="flex min-h-[calc(100vh-57px)]">
      <SidebarClient />
      <main className="flex-1 overflow-auto transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          {children}
        </div>
      </main>
    </div>
  );
}
