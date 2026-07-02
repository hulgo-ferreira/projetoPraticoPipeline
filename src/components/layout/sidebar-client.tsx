'use client';

import { useEffect, useCallback } from 'react';
import { Sidebar } from './sidebar';
import { useSidebar } from './sidebar-context';

export function SidebarClient() {
  const { collapsed, mobileOpen, toggleCollapse, closeMobile } = useSidebar();

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape' && mobileOpen) {
        closeMobile();
      }
    },
    [mobileOpen, closeMobile]
  );

  useEffect(() => {
    if (mobileOpen) {
      document.body.style.overflow = 'hidden';
      document.addEventListener('keydown', handleKeyDown);
    }
    return () => {
      document.body.style.overflow = '';
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [mobileOpen, handleKeyDown]);

  return (
    <>
      <div className="hidden lg:flex flex-col">
        <Sidebar collapsed={collapsed} />
        <button
          onClick={toggleCollapse}
          className="flex items-center justify-center border-t border-gray-200 p-3 text-gray-400 hover:text-gray-600 dark:border-gray-700 dark:text-gray-500 dark:hover:text-gray-300"
          aria-label={collapsed ? 'Expandir sidebar' : 'Recolher sidebar'}
        >
          <svg
            className={`h-5 w-5 transition-transform ${collapsed ? 'rotate-180' : ''}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 19l-7-7 7-7m8 14l-7-7 7-7" />
          </svg>
        </button>
      </div>

      {mobileOpen && (
        <div className="fixed inset-0 z-40 lg:hidden">
          <div className="fixed inset-0 bg-black/50" onClick={closeMobile} />
          <div className="fixed inset-y-0 left-0 flex w-64 flex-col bg-white shadow-xl dark:bg-gray-900">
            <div className="flex items-center justify-between border-b border-gray-200 p-4 dark:border-gray-700">
              <span className="text-sm font-semibold text-gray-900 dark:text-gray-100">Navegação</span>
              <button
                onClick={closeMobile}
                className="rounded-lg p-1 text-gray-400 hover:bg-gray-100 hover:text-gray-600 dark:hover:bg-gray-800 dark:hover:text-gray-300"
                aria-label="Fechar menu"
              >
                <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            </div>
            <Sidebar collapsed={false} onNavigate={closeMobile} />
          </div>
        </div>
      )}
    </>
  );
}
