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
  LoaderCircle,
  Lock,
  ChevronDown,
  Activity,
} from 'lucide-react';
import {
  useUser,
  useAuth,
  useDoc,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import { doc } from 'firebase/firestore';
import { signOut } from 'firebase/auth';
import { useRouter } from 'next/navigation';
import { useLocale } from '@/hooks/use-locale';
import Link from 'next/link';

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

  const displayName =
    locale === 'ar'
      ? employeeProfile?.nameAr || user.displayName
      : employeeProfile?.nameEn || user.displayName;
  
  const userInitials = (displayName?.split(' ').map(n => n[0]).join('') || user.email?.charAt(0))?.toUpperCase();

  return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
           <Button variant="ghost" className="group relative flex items-center gap-2 h-14 rounded-none px-2 md:px-4 hover:bg-muted/50">
            <Avatar className="h-9 w-9">
              <AvatarImage src={employeeProfile?.photoUrl || user.photoURL || undefined} alt={displayName || 'User'}/>
              <AvatarFallback>{userInitials}</AvatarFallback>
            </Avatar>
             <div className="hidden flex-col items-start md:flex">
                <span className="text-sm font-medium">{displayName}</span>
                <span className="text-xs text-muted-foreground">{user.email}</span>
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
            <Link href="/employees/active">
              <Activity className="me-2 h-4 w-4" />
              <span>{t('user_menu.active_employees')}</span>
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
  );
}
