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
  );
}
