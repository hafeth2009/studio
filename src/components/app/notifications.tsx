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
  import { Bell, LoaderCircle } from 'lucide-react';
  import {
    useUser,
    useCollection,
    useFirestore,
    useMemoFirebase,
  } from '@/firebase';
  import { collection, query, orderBy, limit } from 'firebase/firestore';
  import { useLocale } from '@/hooks/use-locale';
  import { Badge } from '@/components/ui/badge';
  import Link from 'next/link';
  import dayjs from 'dayjs';
  import relativeTime from 'dayjs/plugin/relativeTime';
  import { useMemo } from 'react';
  
  dayjs.extend(relativeTime);
  
  type AlertType = {
    id: string;
    title: string;
    createdAt: any;
    readBy?: string[];
  };

export function Notifications() {
    const { t, locale } = useLocale();
    const firestore = useFirestore();
    const { user } = useUser();
  
    const alertsQuery = useMemoFirebase(
      () =>
        firestore
          ? query(collection(firestore, 'alerts'), orderBy('createdAt', 'desc'), limit(5))
          : null,
      [firestore]
    );
    const { data: alerts, isLoading } = useCollection<AlertType>(alertsQuery);
  
    const unreadAlerts = useMemo(() => {
      if (!alerts || !user) return [];
      return alerts.filter(alert => !alert.readBy?.includes(user.uid));
    }, [alerts, user]);
  
  
    const formatDate = (date: any) => {
      if (!date) return '';
      const d = date.seconds ? dayjs.unix(date.seconds) : dayjs(date);
      return d.locale(locale).fromNow();
    };
  
    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button variant="ghost" size="icon" className="relative text-purple-300 hover:bg-purple-500/10 hover:text-purple-300">
            <Bell className="h-5 w-5" />
            {!isLoading && unreadAlerts && unreadAlerts.length > 0 && (
              <Badge
                variant="destructive"
                className="absolute -top-1 -right-1 h-5 w-5 justify-center rounded-full p-0 text-xs"
              >
                {unreadAlerts.length}
              </Badge>
            )}
            <span className="sr-only">Notifications</span>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-80" align="end">
          <DropdownMenuLabel>{t('user_menu.notifications')}</DropdownMenuLabel>
          <DropdownMenuSeparator />
          {isLoading ? (
            <div className="flex items-center justify-center p-4">
              <LoaderCircle className="animate-spin" />
            </div>
          ) : unreadAlerts && unreadAlerts.length > 0 ? (
            <div className="flex flex-col gap-1">
              {unreadAlerts.map((alert) => (
                <DropdownMenuItem key={alert.id} asChild className="h-auto">
                  <Link
                    href={`/alerts/view/${alert.id}`}
                    className="flex flex-col items-start gap-1 whitespace-normal"
                  >
                    <p className="font-medium">{alert.title}</p>
                    <p className="text-xs text-muted-foreground">
                      {formatDate(alert.createdAt)}
                    </p>
                  </Link>
                </DropdownMenuItem>
              ))}
            </div>
          ) : (
            <div className="px-2 py-4 text-center text-sm text-muted-foreground">
              {t('dashboard.alerts.no_alerts')}
            </div>
          )}
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href="/alerts" className="flex justify-center">
              {t('user_menu.view_all_notifications')}
            </Link>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    );
  }
  