import type { Metadata } from 'next';
import { ClerkProvider } from '@clerk/nextjs';
import { ThemeScript } from '@/components/layout/theme-script';
import { ThemeProvider } from '@/components/layout/theme-provider';
import { ToastProvider } from '@/components/ui/toast-context';
import { SidebarProvider } from '@/components/layout/sidebar-context';
import { Header } from '@/components/layout/header';
import { AppLayout } from '@/components/layout/app-layout';
import './globals.css';

export const metadata: Metadata = {
  title: 'Gerenciador de Projetos',
  description: 'Gerencie seus projetos e tarefas',
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="pt-BR" suppressHydrationWarning>
      <head>
        <ThemeScript />
      </head>
      <body className="min-h-screen bg-gray-50 antialiased dark:bg-gray-900">
        <ClerkProvider>
          <ThemeProvider>
            <ToastProvider>
              <SidebarProvider>
                <Header />
                <AppLayout>{children}</AppLayout>
              </SidebarProvider>
            </ToastProvider>
          </ThemeProvider>
        </ClerkProvider>
      </body>
    </html>
  );
}
