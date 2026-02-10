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
import { Users, LoaderCircle } from 'lucide-react';
import Link from 'next/link';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';

export function OnlineUsers() {
    const {t} = useLocale();
    const firestore = useFirestore();
    const activeEmployeesQuery = useMemoFirebase(
        () =>
          firestore
            ? query(collection(firestore, 'employees'), where('status', '==', 'Active'))
            : null,
        [firestore]
      );
    const { data: activeEmployees, isLoading } = useCollection(activeEmployeesQuery);

    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                 <Button variant="ghost" className="relative h-14 w-14 rounded-none">
                    <Users className="h-5 w-5 text-online"/>
                    { !isLoading &&
                        <Badge variant="default" className="absolute top-2 right-2 h-5 w-5 justify-center rounded-full p-0 text-xs bg-green-500 text-white">{activeEmployees?.length || 0}</Badge>
                    }
                </Button>
            </DropdownMenuTrigger>
             <DropdownMenuContent className="w-80" align="end">
                <DropdownMenuLabel>{t('user_menu.online_users')}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                 <DropdownMenuItem asChild>
                    <Link href="/employees/active" className="w-full justify-center">
                        {t('user_menu.view_all_online_users')}
                    </Link>
                </DropdownMenuItem>
            </DropdownMenuContent>
        </DropdownMenu>
    )
}
