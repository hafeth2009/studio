'use client';

import {
  Activity,
  AlertTriangle,
  FileText,
  GanttChartSquare,
  HardHat,
  LoaderCircle,
  Users,
} from 'lucide-react';
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from '@/components/ui/card';
import { useLocale } from '@/hooks/use-locale';
import {
  type CompanyProfile,
} from '@/app/company-information/page';
import {
  useDoc,
  useFirestore,
  useMemoFirebase,
  useCollection,
  WithId,
} from '@/firebase';
import { collection, doc, query, where, orderBy, limit } from 'firebase/firestore';
import { ExpiryAlerts } from '@/components/app/dashboard/expiry-alerts';
import Image from 'next/image';
import { StatsCard } from '@/components/app/dashboard/stats-card';
import { OverviewChart } from '@/components/app/dashboard/overview-chart';
import Link from 'next/link';
import dayjs from 'dayjs';
import relativeTime from 'dayjs/plugin/relativeTime';

dayjs.extend(relativeTime);

type Alert = {
    title: string;
    authorName: string;
    createdAt: any;
};

function RecentActivity() {
    const { t, locale } = useLocale();
    const firestore = useFirestore();

    const alertsQuery = useMemoFirebase(() =>
        firestore ? query(collection(firestore, 'alerts'), orderBy('createdAt', 'desc'), limit(5)) : null
    , [firestore]);
    const { data: recentAlerts, isLoading } = useCollection<Alert>(alertsQuery);
    
    return (
        <Card>
            <CardHeader>
                <CardTitle className="font-headline flex items-center gap-2">
                    <Activity />
                    {t('dashboard.recent_activity.title')}
                </CardTitle>
            </CardHeader>
            <CardContent>
                {isLoading ? (
                    <div className="flex h-40 items-center justify-center">
                        <LoaderCircle className="animate-spin" />
                    </div>
                ) : recentAlerts && recentAlerts.length > 0 ? (
                    <div className="space-y-4">
                        {recentAlerts.map(alert => (
                            <div key={alert.id} className="flex items-start gap-3">
                                <div className="flex size-8 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                                    <AlertTriangle className="size-4" />
                                </div>
                                <div className="flex-1">
                                    <p className="text-sm">
                                        <Link href={`/alerts/view/${alert.id}`} className="font-semibold hover:underline">
                                            {t('dashboard.recent_activity.new_alert')}:
                                        </Link>
                                        &nbsp;{alert.title}
                                    </p>
                                    <p className="text-xs text-muted-foreground">
                                        {t('dashboard.recent_activity.by', { author: alert.authorName })} - {dayjs(alert.createdAt?.toDate()).locale(locale).fromNow()}
                                    </p>
                                </div>
                            </div>
                        ))}
                    </div>
                ) : (
                    <p className="py-8 text-center text-sm text-muted-foreground">{t('dashboard.alerts.no_alerts')}</p>
                )}
            </CardContent>
        </Card>
    )
}


export default function DashboardPage() {
  const { t } = useLocale();
  const firestore = useFirestore();

  const profileDocRef = useMemoFirebase(
    () => (firestore ? doc(firestore, 'companyProfile', 'main') : null),
    [firestore]
  );
  const { data: profile, isLoading: isLoadingProfile } = useDoc<CompanyProfile>(profileDocRef);

  const projectsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'projects')) : null, [firestore]);
  const { data: projects, isLoading: isLoadingProjects } = useCollection(projectsQuery);

  const employeesQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'employees')) : null, [firestore]);
  const { data: employees, isLoading: isLoadingEmployees } = useCollection(employeesQuery);

  const alertsQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'alerts')) : null, [firestore]);
  const { data: alerts, isLoading: isLoadingAlerts } = useCollection(alertsQuery);

  const ncrQuery = useMemoFirebase(() => firestore ? query(collection(firestore, 'nonConformanceReports'), where('status', '==', 'Open')) : null, [firestore]);
  const { data: openNcrs, isLoading: isLoadingNcrs } = useCollection(ncrQuery);

  const isLoading = isLoadingProfile || isLoadingProjects || isLoadingEmployees || isLoadingAlerts || isLoadingNcrs;

  return (
    <div className="flex flex-col gap-8">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-6">
            {isLoadingProfile ? (
                <LoaderCircle className="h-16 w-16 animate-spin" />
            ) : profile?.logoUrl ? (
                <Image src={profile.logoUrl} alt="Company Logo" width={80} height={80} className="rounded-md object-contain" />
            ) : null}
            <div>
                <h1 className="font-headline text-3xl font-semibold text-primary">
                    {t('dashboard.welcome_back_name', { name: profile?.brandName || 'Admin' })}
                </h1>
                <p className="text-muted-foreground">{t('dashboard.welcome_back')}</p>
            </div>
        </div>
      </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
        <StatsCard 
            title={t('dashboard.stats.total_projects')}
            value={isLoadingProjects ? <LoaderCircle className="animate-spin" /> : projects?.length ?? 0}
            icon={<GanttChartSquare className="text-muted-foreground" />}
            description={t('dashboard.stats.projects_description')}
        />
        <StatsCard 
            title={t('dashboard.stats.total_employees')}
            value={isLoadingEmployees ? <LoaderCircle className="animate-spin" /> : employees?.length ?? 0}
            icon={<Users className="text-muted-foreground" />}
            description={t('dashboard.stats.employees_description')}
        />
        <StatsCard 
            title={t('dashboard.stats.active_alerts')}
            value={isLoadingAlerts ? <LoaderCircle className="animate-spin" /> : alerts?.length ?? 0}
            icon={<AlertTriangle className="text-muted-foreground" />}
            description={t('dashboard.stats.alerts_description')}
        />
        <StatsCard 
            title={t('dashboard.stats.open_ncr')}
            value={isLoadingNcrs ? <LoaderCircle className="animate-spin" /> : openNcrs?.length ?? 0}
            icon={<FileText className="text-muted-foreground" />}
            description={t('dashboard.stats.ncr_description')}
        />
      </div>
      
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle className="font-headline">{t('dashboard.overview.title')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <OverviewChart />
                </CardContent>
            </Card>
        </div>
        <div>
            <RecentActivity />
        </div>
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
