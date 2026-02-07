'use client';

import {
  Cog,
  LoaderCircle,
  Users,
  Briefcase,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { useLocale } from '@/hooks/use-locale';
import { useAdmin } from '@/hooks/use-admin';
import {
  CompanyProfileDialog,
  type CompanyProfile,
} from '@/components/app/dashboard/company-profile-dialog';
import {
  useDoc,
  useCollection,
  useFirestore,
  useMemoFirebase,
} from '@/firebase';
import { doc, collection } from 'firebase/firestore';
import { ExpiryAlerts } from '@/components/app/dashboard/expiry-alerts';
import { useMemo } from 'react';

export default function DashboardPage() {
  const { t } = useLocale();
  const { isAdmin } = useAdmin();
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile, isLoading: isLoadingProfile } =
    useDoc<CompanyProfile>(profileDocRef);

  const employeesQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'employees') : null),
    [firestore]
  );
  const { data: employees, isLoading: isLoadingEmployees } =
    useCollection(employeesQuery);

  const uniqueDepartments = useMemo(() => {
    if (!employees) return 0;
    const departments = new Set(employees.map(e => e.department).filter(Boolean));
    return departments.size;
  }, [employees]);


  return (
    <div className="flex flex-col gap-6">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-headline text-2xl font-bold">
            {t('dashboard.main_screen_title')}
          </h1>
          <p className="text-muted-foreground">
            {t('dashboard.welcome_back')}
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <ExpiryAlerts />

        <Card className="lg:col-span-2">
          <CardHeader className="flex flex-row items-start justify-between">
            <div>
              <CardTitle className="font-headline flex items-center gap-2">
                <Briefcase className="size-5" />
                {t('dashboard.company_profile.dialog_title')}
              </CardTitle>
              <CardDescription>{profile?.companyName}</CardDescription>
            </div>
             {isAdmin && (
              <CompanyProfileDialog>
                <Button
                  variant="ghost"
                  size="icon"
                  title={t('dashboard.company_profile.edit_button_tooltip')}
                >
                  <Cog className="size-5" />
                </Button>
              </CompanyProfileDialog>
            )}
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoadingProfile ? (
              <div className="flex items-center justify-center p-8">
                <LoaderCircle className="animate-spin" />
              </div>
            ) : (
              <>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t('dashboard.company_info.cr_number')}
                  </p>
                  <p className="font-semibold">{profile?.crNumber || '-'}</p>
                </div>
                <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t('dashboard.company_info.contractor_number')}
                  </p>
                  <p className="font-semibold">
                    {profile?.contractorNumber || '-'}
                  </p>
                </div>
                 <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t('dashboard.stats.total_employees')}
                  </p>
                  <p className="font-semibold">
                    {isLoadingEmployees ? '...' : employees?.length ?? 0}
                  </p>
                </div>
                 <div>
                  <p className="text-sm font-medium text-muted-foreground">
                    {t('dashboard.stats.total_departments')}
                  </p>
                  <p className="font-semibold">
                    {isLoadingEmployees ? '...' : uniqueDepartments}
                  </p>
                </div>
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
