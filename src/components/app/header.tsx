'use client';

import { SidebarTrigger } from '@/components/ui/sidebar';
import { UserNav } from '@/components/app/user-nav';
import { HijriDateDisplay } from '@/components/app/hijri-date';
import { Leaf } from 'lucide-react';
import { OnlineUsers } from '@/components/app/online-users';
import { Notifications } from '@/components/app/notifications';
import { useDoc, useFirestore, useMemoFirebase } from '@/firebase';
import { doc } from 'firebase/firestore';
import type { CompanyProfile } from '@/app/company-information/page';
import Image from 'next/image';

export function AppHeader() {
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile } = useDoc<CompanyProfile>(profileDocRef);

  return (
    <header className="sticky top-0 z-40 flex h-14 w-full items-center gap-4 border-b bg-header px-4 text-header-foreground shadow-sm sm:px-6">
      <SidebarTrigger className="sm:hidden" />
      <div className="flex items-center gap-2 font-headline text-lg font-bold group">
        <div className="transition-transform duration-300 group-hover:scale-110 group-hover:rotate-12">
          {profile?.logoUrl ? (
            <Image src={profile.logoUrl} alt={profile.companyName || ''} width={28} height={28} className="rounded-sm object-contain" />
          ) : (
            <Leaf />
          )}
        </div>
        <span>{profile?.brandName || 'ERP'}</span>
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
