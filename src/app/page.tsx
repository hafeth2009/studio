'use client';

import { Cog, Users, Leaf, Briefcase, LoaderCircle } from 'lucide-react';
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
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import {
    Breadcrumb,
    BreadcrumbItem,
    BreadcrumbList,
    BreadcrumbPage,
} from '@/components/ui/breadcrumb';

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
    const departments = new Set(
      employees.map((e) => e.department).filter(Boolean)
    );
    return departments.size;
  }, [employees]);

  return (
    <div className="flex flex-col gap-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbPage>{t('dashboard.main_screen_title')}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>
      
      <h1 className="font-headline text-2xl font-semibold">
        {t('dashboard.main_screen_title')}
      </h1>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
            <p><strong>{t('dashboard.company_info.company_name')}:</strong> {profile?.companyName}</p>
            <p><strong>{t('dashboard.company_info.cr_number')}:</strong> {profile?.crNumber}</p>
            <p><strong>{t('dashboard.company_info.contractor_number')}:</strong> {profile?.contractorNumber}</p>
        </div>
        <div className="flex items-center justify-center lg:justify-end">
             <div className="flex size-24 items-center justify-center rounded-lg bg-muted text-muted-foreground">
                <Leaf className="size-12" />
            </div>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>{t('dashboard.program_info.title')}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="overflow-hidden rounded-lg border">
            <Table>
                <TableHeader>
                <TableRow>
                    <TableHead>{t('dashboard.program_info.program_date')}</TableHead>
                    <TableHead>{t('dashboard.program_info.program_number')}</TableHead>
                    <TableHead>{t('dashboard.program_info.planned_cost')}</TableHead>
                    <TableHead>{t('dashboard.program_info.completed_cost')}</TableHead>
                </TableRow>
                </TableHeader>
                <TableBody>
                <TableRow>
                    <TableCell colSpan={4} className="h-24 text-center">
                    {t('projects_page.no_data')}
                    </TableCell>
                </TableRow>
                </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>

      <ExpiryAlerts />
    </div>
  );
}
