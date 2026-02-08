'use client';

import { LoaderCircle } from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import Image from 'next/image';

export default function DashboardPage() {
  const { t } = useLocale();
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile, isLoading: isLoadingProfile } =
    useDoc<CompanyProfile>(profileDocRef);

  return (
    <div className="flex flex-col gap-8">
      <div className="flex items-center gap-6">
        {isLoadingProfile ? (
            <LoaderCircle className="h-8 w-8 animate-spin" />
        ) : profile?.logoUrl ? (
            <Image src={profile.logoUrl} alt="Company Logo" width={80} height={80} className="rounded-md object-contain" />
        ) : null}
        <div>
            <h1 className="font-headline text-2xl font-semibold text-primary">
                {t('dashboard.main_screen_title')}
            </h1>
            {profile && <p className="text-muted-foreground">{profile.companyName}</p>}
        </div>
      </div>

      {isLoadingProfile ? null : (
        <div className="grid grid-cols-1 gap-x-8 gap-y-2 text-sm sm:grid-cols-2 lg:grid-cols-3">
          <p>
            <span className="font-semibold">{t('dashboard.company_info.cr_number')}:</span> {profile?.crNumber}
          </p>
          <p>
            <span className="font-semibold">{t('dashboard.company_info.contractor_number')}:</span> {profile?.contractorNumber}
          </p>
        </div>
      )}

      <div className="overflow-hidden rounded-lg border">
        <Table>
          <TableHeader>
            <TableRow className="bg-muted/50">
              <TableHead className="w-1/4">{t('dashboard.program_info.program_date')}</TableHead>
              <TableHead className="w-1/4">{t('dashboard.program_info.program_number')}</TableHead>
              <TableHead className="w-1/4">{t('dashboard.program_info.planned_cost')}</TableHead>
              <TableHead className="w-1/4">{t('dashboard.program_info.completed_cost')}</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            <TableRow>
              <TableCell colSpan={4} className="h-16 text-center text-muted-foreground">
                {t('projects_page.no_data')}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      </div>
      
      <div className="space-y-4">
        <h2 className="font-headline text-xl font-semibold">
            {t('dashboard.alerts.title')}
        </h2>
        <ExpiryAlerts />
      </div>

    </div>
  );
}
