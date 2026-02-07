'use client';

import {
  Bell,
  Building,
  Cog,
  GanttChartSquare,
  LoaderCircle,
  Users,
  AlertTriangle,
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
import { doc, collection, query, orderBy, limit } from 'firebase/firestore';
import { StatsCard } from '@/components/app/dashboard/stats-card';
import type { Alert as AlertType } from '@/app/alerts/page';
import dayjs from 'dayjs';
import Link from 'next/link';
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

  const projectsQuery = useMemoFirebase(
    () => (firestore ? collection(firestore, 'projects') : null),
    [firestore]
  );
  const { data: projects, isLoading: isLoadingProjects } =
    useCollection(projectsQuery);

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

  const alertsQuery = useMemoFirebase(
    () =>
      firestore
        ? query(collection(firestore, 'alerts'), orderBy('createdAt', 'desc'), limit(3))
        : null,
    [firestore]
  );
  const { data: alerts, isLoading: isLoadingAlerts } =
    useCollection<AlertType>(alertsQuery);

  const isLoading =
    isLoadingProfile ||
    isLoadingProjects ||
    isLoadingEmployees ||
    isLoadingAlerts;

  const formatDate = (date: any) => {
    if (!date) return '';
    if (date.seconds) return dayjs.unix(date.seconds).format('YYYY-MM-DD');
    return dayjs(date).format('YYYY-MM-DD');
  };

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
        <div className="flex items-center gap-2">
          {isAdmin && (
            <CompanyProfileDialog>
              <Button
                variant="outline"
                size="icon"
                title={t('dashboard.company_profile.edit_button_tooltip')}
              >
                <Cog className="size-5" />
              </Button>
            </CompanyProfileDialog>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-5">
        <StatsCard
          title={t('dashboard.stats.total_projects')}
          value={
            isLoadingProjects ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              projects?.length ?? 0
            )
          }
          icon={<GanttChartSquare className="text-muted-foreground" />}
        />
        <StatsCard
          title={t('dashboard.stats.total_employees')}
          value={
            isLoadingEmployees ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              employees?.length ?? 0
            )
          }
          icon={<Users className="text-muted-foreground" />}
        />
        <StatsCard
          title={t('dashboard.stats.total_departments')}
          value={
            isLoadingEmployees ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              uniqueDepartments
            )
          }
          icon={<Briefcase className="text-muted-foreground" />}
        />
        <StatsCard
          title={t('dashboard.stats.active_alerts')}
          value={
            isLoadingAlerts ? (
              <LoaderCircle className="animate-spin" />
            ) : (
              alerts?.length ?? 0
            )
          }
          icon={<Bell className="text-muted-foreground" />}
        />
        <StatsCard
          title={t('dashboard.stats.open_safety_reports')}
          value={0}
          icon={<AlertTriangle className="text-muted-foreground" />}
        />
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Bell className="size-5" />
              {t('dashboard.alerts.title')}
            </CardTitle>
            <CardDescription>{t('dashboard.alerts.description')}</CardDescription>
          </CardHeader>
          <CardContent>
            {isLoadingAlerts ? (
              <div className="flex items-center justify-center p-8">
                <LoaderCircle className="animate-spin" />
              </div>
            ) : alerts && alerts.length > 0 ? (
              <div className="space-y-4">
                {alerts.map((alert) => (
                  <div key={alert.id} className="flex items-start gap-4">
                    <div
                      className={`mt-1 flex size-3 shrink-0 items-center justify-center rounded-full ${
                        alert.type === 'Urgent'
                          ? 'bg-destructive'
                          : 'bg-primary'
                      }`}
                    >
                      <span className="sr-only">{alert.type}</span>
                    </div>
                    <div className="flex-1">
                      <p className="font-medium">{alert.title}</p>
                      <p className="text-sm text-muted-foreground">
                        {t('alerts_page.table.author_and_date', {
                          author: alert.authorName,
                          date: formatDate(alert.createdAt),
                        })}
                      </p>
                    </div>
                    <Button asChild variant="secondary" size="sm">
                      <Link href="/alerts">
                        {t('dashboard.alerts.view_button')}
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            ) : (
              <p className="py-8 text-center text-sm text-muted-foreground">
                {t('dashboard.alerts.no_alerts')}
              </p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2">
              <Building className="size-5" />
              {t('dashboard.company_profile.dialog_title')}
            </CardTitle>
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
                    {t('dashboard.company_info.company_name')}
                  </p>
                  <p className="font-semibold">{profile?.companyName || '-'}</p>
                </div>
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
              </>
            )}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
