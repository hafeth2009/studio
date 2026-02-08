'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/app/user-nav';
import { HijriDateDisplay } from '@/components/app/hijri-date';
import { Leaf } from 'lucide-react';
import { OnlineUsers } from '@/components/app/online-users';
import { Notifications } from '@/components/app/notifications';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-14 w-full items-center gap-4 border-b bg-header px-4 text-header-foreground shadow-sm sm:px-6">
      <SidebarTrigger className="sm:hidden" />
      <div className="flex items-center gap-2 font-headline text-lg font-bold">
        <Leaf />
        <span>ERP</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <HijriDateDisplay />
      </div>
      <div className="flex items-center gap-2">
        <OnlineUsers />
        <Notifications />
        <UserNav />
      </div>
    </header>
  );
}
