'use client';

import {
  Cog,
  Camera,
  Video,
  LoaderCircle,
} from 'lucide-react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import {
  type CompanyProfile,
} from '@/app/company-information/page';
import {
  useDoc,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import { doc } from 'firebase/firestore';
import { ExpiryAlerts } from '@/components/app/dashboard/expiry-alerts';
import { Button } from '@/components/ui/button';

function CompanyInfo() {
  const { t } = useLocale();
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile, isLoading: isLoadingProfile } = useDoc<CompanyProfile>(profileDocRef);

  if (isLoadingProfile) {
    return (
      <Card>
        <CardContent className="p-4">
          <div className="flex h-10 items-center justify-center">
            <LoaderCircle className="mx-auto animate-spin" />
          </div>
        </CardContent>
      </Card>
    )
  }

  return (
    <Card>
      <CardContent className="p-4 grid grid-cols-1 md:grid-cols-3 gap-4 text-sm">
        <div className="flex gap-2">
            <span className="font-semibold">{t('dashboard.company_info.company_name')}:</span>
            <span className="text-muted-foreground">{profile?.companyName}</span>
        </div>
        <div className="flex gap-2">
            <span className="font-semibold">{t('dashboard.company_info.cr_number')}:</span>
            <span className="text-muted-foreground">{profile?.crNumber}</span>
        </div>
        <div className="flex gap-2">
            <span className="font-semibold">{t('dashboard.company_info.contractor_number')}:</span>
            <span className="text-muted-foreground">{profile?.contractorNumber}</span>
        </div>
      </CardContent>
    </Card>
  )
}

function ProgramInfoBar() {
    const { t } = useLocale();
    return (
        <Card>
            <CardContent className="p-0">
                <div className="grid grid-cols-4 text-center text-sm font-semibold text-muted-foreground">
                    <div className="p-3 border-e rtl:border-e-0 rtl:border-s">{t('dashboard.program_info.program_date')}</div>
                    <div className="p-3 border-e rtl:border-e-0 rtl:border-s">{t('dashboard.program_info.program_number')}</div>
                    <div className="p-3 border-e rtl:border-e-0 rtl:border-s">{t('dashboard.program_info.planned_cost')}</div>
                    <div className="p-3">{t('dashboard.program_info.completed_cost')}</div>
                </div>
            </CardContent>
        </Card>
    );
}

export default function DashboardPage() {
  const { t } = useLocale();
  
  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-headline text-2xl font-semibold text-primary">
            {t('dashboard.main_screen_title')}
        </h1>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="icon" className="h-9 w-9"><Cog className="h-5 w-5"/></Button>
          <Button variant="outline" size="icon" className="h-9 w-9"><Camera className="h-5 w-5"/></Button>
          <Button variant="outline" size="icon" className="h-9 w-9"><Video className="h-5 w-5"/></Button>
        </div>
      </div>
      
      <CompanyInfo />
      <ProgramInfoBar />
      <ExpiryAlerts />

    </div>
  );
}
