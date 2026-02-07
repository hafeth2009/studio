'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from './user-nav';
import { HijriDateDisplay } from './hijri-date';
import { Leaf, Users } from 'lucide-react';
import { LangSwitcher } from './lang-switcher';
import { ThemeSwitcher } from './theme-switcher';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';

function OnlineUsers() {
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-green-400 hover:bg-green-500/10 hover:text-green-400">
                    <Users />
                    <Badge variant="default" className="absolute -top-1 -right-1 h-5 w-5 justify-center rounded-full p-0 text-xs bg-green-500 text-white">5</Badge>
                </Button>
            </DropdownMenuTrigger>
             <DropdownMenuContent className="w-80" align="end">
                <DropdownMenuLabel>Online Users</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem>
                    <p className="p-4 text-center text-sm text-muted-foreground">Coming Soon</p>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}


export function AppHeader() {
  return (
    <header className="sticky top-0 z-40 flex h-14 w-full items-center gap-4 border-b bg-header px-4 text-header-foreground shadow-sm sm:px-6">
      <SidebarTrigger className="sm:hidden" />
      <div className="flex items-center gap-2 font-headline text-lg font-bold">
        <Leaf />
        <span>Alinjaz ERP</span>
      </div>
      <div className="flex flex-1 items-center justify-center">
        <HijriDateDisplay />
      </div>
      <div className="flex items-center gap-2">
        <OnlineUsers />
        <UserNav />
      </div>
    </header>
  );
}
