'use client';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarInset,
  SidebarProvider,
} from '@/components/ui/sidebar';
import { Nav } from '@/components/app/nav';
import { AppHeader } from '@/components/app/header';
import { Briefcase, LoaderCircle } from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useUser } from '@/firebase';
import { useRouter } from 'next/navigation';
import React from 'react';

const AUTH_ROUTES = ['/login', '/signup'];

export function AppLayout({ children }: { children: React.ReactNode }) {
  const { locale, dir } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();

  const isAuthRoute = AUTH_ROUTES.includes(pathname);

  React.useEffect(() => {
    if (!isUserLoading) {
      if (user && isAuthRoute) {
        router.push('/');
      } else if (!user && !isAuthRoute) {
        router.push('/login');
      }
    }
  }, [user, isUserLoading, isAuthRoute, router]);

  const showLayout = !isAuthRoute && !isUserLoading && user;

  if (isUserLoading || (!user && !isAuthRoute)) {
    return (
      <html lang={locale} dir={dir} suppressHydrationWarning>
        <body>
          <div className="flex h-screen items-center justify-center">
            <LoaderCircle className="size-8 animate-spin" />
          </div>
        </body>
      </html>
    );
  }

  return (
    <html lang={locale} dir={dir} suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Poppins:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=PT+Sans:wght@400;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Source+Code+Pro:wght@400&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        className={cn('font-body antialiased', 'bg-background text-foreground')}
      >
        {showLayout ? (
          <SidebarProvider>
            <Sidebar>
              <SidebarHeader className="p-4">
                <div className="flex items-center gap-2">
                  <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                    <Briefcase className="size-5" />
                  </div>
                  <h1 className="font-headline text-xl font-semibold">
                    CUCM SEC
                  </h1>
                </div>
              </SidebarHeader>
              <SidebarContent>
                <Nav />
              </SidebarContent>
            </Sidebar>
            <SidebarInset>
              <AppHeader />
              <main className="p-4 md:p-6">{children}</main>
            </SidebarInset>
          </SidebarProvider>
        ) : (
          <main>{children}</main>
        )}
      </body>
    </html>
  );
}
