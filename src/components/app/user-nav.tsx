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
import { Avatar, AvatarFallback, AvatarImage } from '@/components/ui/avatar';
import {
  LogOut,
  Settings,
  User as UserIcon,
  Bell,
  LoaderCircle,
  Lock,
  Users
} from 'lucide-react';
import {
  useUser,
  useAuth,
  useCollection,
  useFirestore,
  useMemoFirebase,
  useDoc,
} from '@/firebase';
import { collection, query, orderBy, limit, doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import { Badge } from '../ui/badge';
import Link from 'next/link';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';
import { useMemo } from 'react';
import { cn } from '@/lib/utils';

dayjs.extend(relativeTime);

type AlertType = {
  id: string;
  title: string;
  createdAt: any;
  readBy?: string[];
};


function OnlineUsers() {
    const {t} = useLocale();
    return (
        <DropdownMenu>
            <DropdownMenuTrigger asChild>
                <Button variant="ghost" size="icon" className="relative text-green-400 hover:bg-green-500/10 hover:text-green-400">
                    <Users />
                    <Badge variant="default" className="absolute -top-1 -right-1 h-5 w-5 justify-center rounded-full p-0 text-xs bg-green-500 text-white">0</Badge>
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

function Notifications() {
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

type UserProfile = {
  photoUrl?: string;
  nameEn?: string;
  nameAr?: string;
};

export function UserNav() {
  const { user } = useUser();
  const auth = useAuth();
  const router = useRouter();
  const { t, locale } = useLocale();
  const firestore = useFirestore();

  const employeeDocRef = useMemoFirebase(
    () => (firestore && user ? doc(firestore, 'employees', user.uid) : null),
    [firestore, user]
  );
  const { data: employeeProfile, isLoading: isLoadingProfile } =
    useDoc<UserProfile>(employeeDocRef);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      router.push('/login');
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  if (!user) {
    return (
      <Button onClick={() => router.push('/login')}>
        {t('auth.login_button')}
      </Button>
    );
  }

  const getInitials = (name: string | null | undefined) => {
    if (!name) return 'U';
    const names = name.split(' ');
    if (names.length > 1) {
      return `${names[0][0]}${names[1][0]}`;
    }
    return name[0];
  };

  const displayName =
    locale === 'ar'
      ? employeeProfile?.nameAr || user.displayName
      : employeeProfile?.nameEn || user.displayName;

  const photoURL = employeeProfile?.photoUrl || user.photoURL;

  return (
    <div className="flex items-center gap-2">
      <OnlineUsers />
      <Notifications />
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
           <Button variant="ghost" className="relative h-10 gap-2 px-2 hover:bg-blue-500/10">
            <Avatar className="h-8 w-8">
              <AvatarImage src={photoURL || ''} alt={displayName || 'User'} />
              <AvatarFallback>
                {isLoadingProfile ? (
                  <LoaderCircle className="size-4 animate-spin" />
                ) : (
                  getInitials(displayName)
                )}
              </AvatarFallback>
            </Avatar>
             <div className="hidden flex-col items-start text-left text-header-foreground lg:flex">
                <span className="text-xs">{t('user_menu.my_account')}</span>
                <span className="text-sm font-medium leading-none">{displayName}</span>
             </div>
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent className="w-56" align="end" forceMount>
          <DropdownMenuLabel className="font-normal">
            <div className="flex flex-col space-y-1">
              <p className="text-sm font-medium leading-none">
                {displayName || ''}
              </p>
              <p className="text-xs leading-none text-muted-foreground">
                {user.email}
              </p>
            </div>
          </DropdownMenuLabel>
          <DropdownMenuSeparator />
          <DropdownMenuItem asChild>
            <Link href={`/employees/view/${user.uid}`}>
              <UserIcon className="me-2 h-4 w-4" />
              <span>{t('user_menu.profile')}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings">
              <Settings className="me-2 h-4 w-4" />
              <span>{t('user_menu.settings')}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuItem asChild>
            <Link href="/settings/change-password">
                <Lock className="me-2 h-4 w-4" />
                <span>{t('user_menu.change_password')}</span>
            </Link>
          </DropdownMenuItem>
          <DropdownMenuSeparator />
          <DropdownMenuItem onClick={handleLogout}>
            <LogOut className="me-2 h-4 w-4" />
            <span>{t('user_menu.logout')}</span>
          </DropdownMenuItem>
        </DropdownMenuContent>
      </DropdownMenu>
    </div>
  );
}
