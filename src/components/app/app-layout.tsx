'use client';
import { cn } from '@/lib/utils';
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarProvider,
  useSidebar,
} from '@/components/ui/sidebar';
import { Nav } from '@/app/nav';
import { AppHeader } from '@/components/app/header';
import {
  Leaf,
  ChevronsLeft,
  ChevronsRight,
  LoaderCircle,
} from 'lucide-react';
import { usePathname } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { useUser, useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import { useRouter } from 'next/navigation';
import React from 'react';
import { SidebarShortcuts } from './sidebar-shortcuts';
import type { CompanyProfile } from '@/app/company-information/page';
import Image from 'next/image';

const AUTH_ROUTES = ['/login', '/signup'];

function SidebarToggleButton() {
  const { toggleSidebar, state } = useSidebar();
  const { dir, t } = useLocale();
  const isOpen = state === 'expanded';

  const Icon = isOpen
    ? dir === 'rtl'
      ? ChevronsRight
      : ChevronsLeft
    : dir === 'rtl'
      ? ChevronsLeft
      : ChevronsRight;

  const buttonText = isOpen ? t('sidebar.collapse') : t('sidebar.expand');

  return (
    <SidebarMenu>
      <SidebarMenuItem>
        <SidebarMenuButton onClick={toggleSidebar} tooltip={buttonText}>
          <Icon />
          <span>{buttonText}</span>
        </SidebarMenuButton>
      </SidebarMenuItem>
    </SidebarMenu>
  );
}

export function AppLayout({ children }: { children: React.ReactNode }) {
  // This hook will still run and apply lang/dir to the <html> element
  const { dir } = useLocale();
  const pathname = usePathname();
  const router = useRouter();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile } = useDoc<CompanyProfile>(profileDocRef);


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
      <div className="flex h-screen items-center justify-center">
        <LoaderCircle className="size-8 animate-spin" />
      </div>
    );
  }

  return (
    <>
      {showLayout ? (
        <SidebarProvider>
          <Sidebar side={dir === 'rtl' ? 'right' : 'left'} collapsible="icon">
            <SidebarHeader>
              <div className="flex items-center gap-2 group">
                <div className="flex size-8 items-center justify-center rounded-lg bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
                  {profile?.logoUrl ? (
                      <Image src={profile.logoUrl} alt={profile.companyName || ''} width={20} height={20} className='rounded-sm object-contain' />
                    ) : (
                      <Leaf className="size-5" />
                    )}
                </div>
                <h1 className="font-headline text-xl font-semibold text-foreground">
                  {profile?.brandName || 'ERP'}
                </h1>
              </div>
            </SidebarHeader>
            <SidebarShortcuts />
            <SidebarContent>
              <Nav />
            </SidebarContent>
            <SidebarFooter>
              <SidebarToggleButton />
            </SidebarFooter>
          </Sidebar>
          <SidebarInset>
            <AppHeader />
            <main className="p-4 md:p-6">{children}</main>
          </SidebarInset>
        </SidebarProvider>
      ) : (
        <main>{children}</main>
      )}
    </>
  );
}
