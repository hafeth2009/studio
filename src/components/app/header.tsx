'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { HijriDateDisplay } from './hijri-date';
import { Leaf } from 'lucide-react';
import { LangSwitcher } from './lang-switcher';
import { ThemeSwitcher } from './theme-switcher';

export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-14 w-full items-center gap-4 border-b bg-background px-4 text-foreground shadow-sm sm:px-6">
      <SidebarTrigger className="sm:hidden" />
      <div className="flex items-center gap-2 font-headline text-lg font-bold text-primary">
        <Leaf />
        <span>ERP Application</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <HijriDateDisplay />
      </div>
      <div className="flex items-center gap-2">
        <ThemeSwitcher />
        <LangSwitcher />
        <UserNav />
      </div>
    </header>
  );
}
