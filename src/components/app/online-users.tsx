'use client';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
  } from '@/components/ui/dropdown-menu';
  import { Button } from '@/components/ui/button';
  import { Badge } from '@/components/ui/badge';
import { useLocale } from '@/hooks/use-locale';
import { Users } from 'lucide-react';

export function OnlineUsers() {
    const {t} = useLocale();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button className="relative h-14 w-14 rounded-none bg-online text-white hover:bg-online/90">
                    <Users />
                    <Badge variant="default" className="absolute -top-1 -right-1 h-5 w-5 justify-center rounded-full p-0 text-xs bg-red-500 text-white">0</Badge>
                </Button>
            </DropdownMenuTrigger>
             <DropdownMenuContent className="w-80" align="end">
                <DropdownMenuLabel>{t('user_menu.online_users')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                 <div className="px-2 py-4 text-center text-sm text-muted-foreground">
                    {t('coming_soon.description')}
                </div>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
